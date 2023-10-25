<template>
  <el-dialog :title='dialogTitle' :visible.sync='dialogVisible' width='1400px' center top='10vh'
             @close='dialogClose' :close-on-click-modal='false'>
    <el-table
      :data='tableData'
      v-loading='tableLoading'
      style='width: 98%; margin: 10px auto;'
      border
      :header-cell-style='headerCellStyle'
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
        <template slot-scope='scope'>
          <div v-for='(item, index) in scope.row.adjustAccountDetailSupplierVos'>
            <el-table-column :prop='item.supplierName' label='供应商' align='center'
                             min-width='100px'/>
            <el-table-column :prop='item.type' label='费用类型' align='center' min-width='100px'/>
            <el-table-column :prop='item.zcRate' label='支出税率' align='center' min-width='100px'/>
            <el-table-column :prop='item.zcPrice' label='支出总金额' align='center'
                             min-width='100px'/>
            <el-table-column :prop='item.zcCount' label='供应商数量' align='center'
                             min-width='100px'/>
            <el-table-column :prop='item.startPlace' label='起始地' align='center' min-width='100px'/>
            <el-table-column :prop='item.startPort' label='起始港' align='center' min-width='100px'/>
            <el-table-column :prop='item.endPlace' label='交车地' align='center' min-width='100px'/>
            <el-table-column :prop='item.endPort' label='交车港' align='center' min-width='100px'/>
          </div>
        </template>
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
