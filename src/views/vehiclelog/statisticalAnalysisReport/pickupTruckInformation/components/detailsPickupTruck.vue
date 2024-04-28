<template>
  <el-dialog :title='dialogTitle' :visible.sync='detailDialogVisible' width='800px' center top='10vh'>
    <div class='detail'>
      <div class='baseInfo'>
          <div class="operationTable">
            <el-table :data="tableData" v-loading="tableLoading" border :span-method="objectSpanMethod" row-key="id">
              <el-table-column  prop="number" label="序号" align="center" width="60px"/>
              <el-table-column  prop="consignorName" label="委托单位" align="center" width="130px" show-overflow-tooltip/>
              <el-table-column  prop="type" label="类别" align="center" />
              <el-table-column  prop="batchNumber" label="批次号" align="center" width="110px"/>
              <el-table-column  prop="waybillNo" label="运单号" align="center" width="110px"/>
              <el-table-column  prop="frameNumber" label="底盘号" align="center" width="110px"/>
              <el-table-column  prop="brandName" label="品牌" align="center" />
              <el-table-column  label="起运地" align="center" >
                <template slot-scope="scope">
                  <span>{{ scope.row.startPortName ? scope.row.startPortName : '-' }}</span>
                </template>
              </el-table-column>
              <el-table-column label="交车地" align="center" >
                <template slot-scope="scope">
                  <span>{{ scope.row.deliveryPortName ? scope.row.deliveryPortName : '-' }}</span>
                </template>
              </el-table-column>
              <el-table-column label="航次结束时间" align="center" width="110px" show-overflow-tooltip>
                <template slot-scope="scope">
                 <span>{{scope.row.endTime | formatTime}}</span>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
    </div>
  </el-dialog>
</template>
<script>
import { vehicleDeployInfoDetail} from "@/service/vehiclelog";
import {formatTime} from "@/config/mUtils";

export default {
  data(){
    return{
      detailDialogVisible: false,
      dialogTitle: '',
      tableData: [],
      tableLoading: false
    }
  },
  filters: {
    formatTime(val) {
      if (val) {
        return formatTime(val, "yyyy-mm-dd hh:ii:ss")
      } else {
        return ''
      }
    },
  },
  methods:{
    async dialogOpen(title, row,deliverStartTime,deliverEndTime,loadingDate,deliveryDate) {
      this.dialogTitle = title
      this.detailDialogVisible = true;
      this.tableLoading = true
      const res = await vehicleDeployInfoDetail({
        consignorName: row.consignorName,
        brandName: row.brandName,
        type: row.type,
        deliverStartTime: deliverStartTime,
        deliverEndTime: deliverEndTime,
        loadingDate: loadingDate,
        deliveryDate: deliveryDate
      });
      if (res.status !== 0) return this.$message.error(res.message);
      this.tableLoading = false
      this.tableData = this.mergeSerialNumbers(res.data)
    },
    mergeSerialNumbers(data){
      let flag = 1
      for(let i = 0; i < data.length; i++) {
        if (data.length - 1 > i) {
          if (data[i].consignorName === data[i + 1].consignorName && data[i].type === data[i + 1].type &&
            data[i].batchNumber === data[i + 1].batchNumber && data[i].waybillNo === data[i + 1].waybillNo &&
            data[i].frameNumber === data[i + 1].frameNumber && data[i].brandName === data[i + 1].brandName &&
            data[i].endTime === data[i + 1].endTime) {
            data[i]['number'] = flag
            data[i + 1]['number'] = flag
          } else {
            data[i]['number'] = flag
            flag += 1
          }
        }else {
          if(!data[i]['number']){
            data[i]['number'] = flag
          }
        }
      }
      return data
    },
    objectSpanMethod({ row, column, rowIndex, columnIndex }){
      const data = [
        {
          columnIndex: 0,
          value: 'number',
        },
        {
          columnIndex: 1,
          value: 'consignorName',
        },
        {
          columnIndex: 2,
          value: 'type',
        },
        {
          columnIndex: 3,
          value: 'batchNumber',
        },
        {
          columnIndex: 4,
          value: 'waybillNo',
        },
        {
          columnIndex: 5,
          value: 'frameNumber',
        },
        {
          columnIndex: 6,
          value: 'brandName',
        },
        {
          columnIndex: 9,
          value: 'endTime',
        },
      ];
      for (let index = 0; index < data.length; index++) {
        if (columnIndex === data[index].columnIndex) {
          const _row = this.filterData(this.tableData, data[index].value)[rowIndex];
          const _col = _row > 0 ? 1 : 0;
          return {
            rowspan: _row,
            colspan: _col,
          };
        }

      }
    },
    // 根据是否有相同数据返回一个如[2,0,3,0,0]格式的数组(公共的)
    filterData(arr, value) {
      let spanOneArr = [];
      let concatOne = 0;
      arr.forEach((item, index) => {
        if (index === 0 ) {
          spanOneArr.push(1);
        } else {
            if (item['consignorName'] !== arr[index - 1]['consignorName'] ||
              item['type'] !== arr[index - 1]['type'] || item['batchNumber'] !== arr[index - 1]['batchNumber']
            || item['waybillNo'] !== arr[index - 1]['waybillNo'] || item['frameNumber'] !== arr[index - 1]['frameNumber']
            || item['brandName'] !== arr[index - 1]['brandName']) {
              spanOneArr.push(1);
              concatOne = index;
            } else if (item[value] === arr[index - 1][value]) {
              spanOneArr[concatOne] += 1;
              spanOneArr.push(0);
            } else {
              spanOneArr.push(1);
              concatOne = index;
            }
        }
      });
      return spanOneArr;
    },
  }
}
</script>


<style scoped lang="scss">

</style>
