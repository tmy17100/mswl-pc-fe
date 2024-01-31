<template>
  <el-dialog :title='dialogTitle' :visible.sync='detailDialogVisible' width='800px' center top='10vh'>
    <div class='detail'>
      <div class='baseInfo'>
          <div class="operationTable">
            <el-table :data="tableData" v-loading="tableLoading" border >
              <el-table-column  type="index" label="序号" align="center" width="60px"/>
              <el-table-column  prop="batchNumber" label="批次号" align="center" />
              <el-table-column  prop="waybillNo" label="运单号" align="center" />
              <el-table-column  prop="frameNumber" label="底盘号" align="center" />
              <el-table-column  prop="brandName" label="品牌" align="center" />
              <el-table-column  label="起运地" align="center" >
                <template slot-scope="scope">
                  <span>{{ scope.row.departurePlace ? scope.row.departurePlace : '-' }}</span>
                </template>
              </el-table-column>
              <el-table-column label="交车地" align="center" >
                <template slot-scope="scope">
                  <span>{{ scope.row.arrivePlace ? scope.row.arrivePlace : '-' }}</span>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
    </div>
  </el-dialog>
</template>
<script>
import {vehicleDeployInfoCvCarList} from "@/service/vehiclelog";

export default {
  data(){
    return{
      detailDialogVisible: false,
      dialogTitle: '',
      tableData: [],
      tableLoading: false
    }
  },
  methods:{
    async dialogOpen(title, consignorName, brandName, type) {
      this.dialogTitle = title
      this.detailDialogVisible = true;
      this.tableLoading = true
      const res = await vehicleDeployInfoCvCarList({
        voyageNumber: '',
        consignorName: consignorName,
        supplierName: '',
        batchNumber: '',
        waybillNo: '',
        frameNumber: '',
        brandName: brandName,
        state: '',
        shipName: '',
        startPlanDate: '',
        endPlanDate: '',
        startLoadingDate: '',
        endLoadingDate: '',
        type: type,
        rows: 10,
        page: 1
      });
      if (res.status !== 0) return this.$message.error(res.message);
      this.tableLoading = false
      this.tableData = res.data.data.filter(item => {
        return ((item.transportType1 !== '公路' && item.transportType2 !== '公路' && item.transportType3 !== '公路'))
      });
    },
  }
}
</script>


<style scoped lang="scss">

</style>
