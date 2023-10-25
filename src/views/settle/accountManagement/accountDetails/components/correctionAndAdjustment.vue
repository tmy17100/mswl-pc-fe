<template>
  <el-dialog :title='dialogTitle' :visible.sync='dialogVisible' width='1400px' center top='10vh'
             @close='dialogClose' :close-on-click-modal='false'>
    <el-table
      :data='tableData'
      v-loading='tableLoading'
      style='width: 98%; margin: 10px auto;'
      border
      :header-cell-style='headerCellStyle'
      :span-method='objectSpanMethod'
    >
      <el-table-column label='收入端' align='center'>
        <el-table-column prop='standingBookMonth' label='台账月' align='center' min-width='100px'/>
        <el-table-column prop='consignorName' label='委托商' align='center' min-width='100px'/>
        <el-table-column prop='srYFRate' label='收入运费税率' align='center' min-width='100px'/>
        <el-table-column prop='yfprice' label='收入总运费' align='center' min-width='100px'/>
        <el-table-column prop='yfcount' label='收入运费数量' align='center' min-width='100px'/>
        <el-table-column prop='srZXRate' label='收入装卸费税率' align='center' min-width='100px'/>
        <el-table-column prop='zxprice' label='装卸费' align='center' min-width='100px'/>
        <el-table-column prop='zxcount' label='收入装卸费数量' align='center' min-width='100px'/>
        <el-table-column prop='startPlace' label='起始地' align='center' min-width='100px'/>
        <el-table-column prop='startPort' label='起始港' align='center' min-width='100px'/>
        <el-table-column prop='endPlace' label='交车地' align='center' min-width='100px'/>
        <el-table-column prop='endPort' label='交车港' align='center' min-width='100px'/>
      </el-table-column>
      <el-table-column label='成本端' align='center'>
        <el-table-column prop='supplierName' label='供应商' align='center' min-width='100px'/>
        <el-table-column prop='type' label='费用类型' align='center' min-width='100px'/>
        <el-table-column prop='zcRate' label='支出税率' align='center' min-width='100px'/>
        <el-table-column prop='zcPrice' label='支出总金额' align='center' min-width='100px'/>
        <el-table-column prop='zcCount' label='供应商数量' align='center' min-width='100px'/>
        <el-table-column prop='startPlace2' label='起始地' align='center' min-width='100px'/>
        <el-table-column prop='startPort2' label='起始港' align='center' min-width='100px'/>
        <el-table-column prop='endPlace2' label='交车地' align='center' min-width='100px'/>
        <el-table-column prop='endPort2' label='交车港' align='center' min-width='100px'/>
      </el-table-column>
    </el-table>
  </el-dialog>
</template>

<script>
import {adjustAccountDetail} from '@/service/account';

export default {
  name: 'CorrectionAndAdjustment',
  data() {
    return {
      dialogTitle: '纠错调账',
      tableLoading: false,
      dialogVisible: false,
      submitLoading: false,
      tableData: [],
      headerCellStyle: {
        'color': '#3B3B3B',
        'font-size': '13px',
        'height': '48px',
        'background': '#E8E8E8',
      },
    };
  },
  methods: {
    getType(type) {
      switch (type) {
        case 1:
          return '公路运费';
        case 2:
          return '水路运费';
        case 3:
          return '装船费';
        case 4:
          return '卸船费';
        case 5:
          return '过驳费';
        case 6:
          return '转船费';
        case 7:
          return '堆存费';
        case 8:
          return '提车费';
        default:
          return '--';
      }
    },
    // 合并相同列
    objectSpanMethod({
                       row,
                       column,
                       rowIndex,
                       columnIndex,
                     }) {
      // data ：需要修改的列数和列的属性 第一列从0开始
      const data = [
        {columnIndex: 0, value: 'standingBookMonth'},
        {columnIndex: 1, value: 'consignorName'},
        {columnIndex: 2, value: 'srYFRate'},
        {columnIndex: 3, value: 'yfprice'},
        {columnIndex: 4, value: 'yfcount'},
        {columnIndex: 5, value: 'srZXRate'},
        {columnIndex: 6, value: 'zxprice'},
        {columnIndex: 7, value: 'zxcount'},
        {columnIndex: 8, value: 'startPlace'},
        {columnIndex: 9, value: 'startPort'},
        {columnIndex: 10, value: 'endPlace'},
        {columnIndex: 11, value: 'endPort'},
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
        if (index === 0) {
          spanOneArr.push(1);
        } else {
          // name 修改
          if (item[value] === arr[index - 1][value]) {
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
    // 打开弹出框
    dialogOpen(searchForm) {
      this.getTableData(searchForm);
      this.dialogVisible = true;
    },
    async getTableData(searchForm) {
       this.tableLoading = true;
       const data = await adjustAccountDetail(searchForm);
       if (data.status !== 0) return this.$message.warning(data.message)
       this.tableLoading = false;
       this.tableData = data.data;
    },
    dialogClose() {
      this.dialogVisible = false;
      this.tableData = []
    },
  },
};
</script>

<style lang='scss' scoped>
::v-deep .el-dialog {
  //max-height: 78vh;
  overflow: auto;
}

.btnContainer {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 13px;
  margin-top: 20px;

  button {
    margin: 0 15px;
  }
}
</style>
