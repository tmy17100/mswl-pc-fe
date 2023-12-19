<template>
  <div class='mainContainer' v-loading="importLoading">
    <div class='nav'>
      <el-form :model='searchForm' label-width='130px' :inline='true'>
        <el-form-item label='委托商：'>
          <el-input v-model='searchForm.customerName' size='mini' placeholder='请输入委托商' />
        </el-form-item>
        <el-form-item label='港口/库房名称：'>
          <el-input v-model='searchForm.name' size='mini' placeholder='请输入港口/库房名称' />
        </el-form-item>
        <el-form-item label='结算类型：'>
          <el-select v-model='searchForm.settlementType' size='mini' filterable style='width:100%'
                     placeholder='请选择结算类型' value-key='id'>
            <el-option label='全部' value='' />
            <el-option v-for='item in settlementTypeOptions' :key='item.value' :label='item.label'
                       :value='item.value' />
          </el-select>
        </el-form-item>
        <el-form-item label='台账月：'>
          <el-date-picker v-model='searchForm.standingBookMonth' size='mini' value-format='yyyy-MM'
                          type='month' placeholder='请选择台账月' />
        </el-form-item>
        <el-form-item label='品牌：'>
          <el-input v-model='searchForm.brand' size='mini' placeholder='请输入品牌' />
        </el-form-item>
        <el-form-item label='原结算对账编号：'>
          <el-input v-model='searchForm.actNoSub' size='mini' placeholder='请输入原结算对账编号' />
        </el-form-item>
        <el-form-item label='原结算对账标题：'>
          <el-input v-model='searchForm.titleSub' size='mini' placeholder='请输入原结算对账标题' />
        </el-form-item>
        <el-form-item label='是否生成对账单:'>
          <el-select v-model='searchForm.isReconciliation' size='mini' placeholder='请选择是否生成对账单'>
            <el-option label='全部' value='' />
            <el-option label='是' :value='1' />
            <el-option label='否' :value='0' />
            <el-option label='部分生成' :value='2' />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button size='small' style='margin-left: 10px;' class='searchBtn' @click='searchBtn'>
            查询
          </el-button>
          <el-button size='small' class='resetBtn' @click='resetBtn'>重置</el-button>
          <el-button size='small' type='primary' @click='generateStatement'>生成对账单</el-button>
          <el-button size='small' type='primary' @click='refreshBtn'>刷新补结算</el-button>
        </el-form-item>
      </el-form>
    </div>
    <el-row>
      <el-col :span='24' style='text-align: end;font-size: 14px!important;' class='exportButton'>
        <div style='display: flex;justify-content: flex-end;'>
          <span @click='download'>模板下载</span>
          <batch-import :uploadUrl='uploadUrl' @importSuccess='searchBtn' @changeImportLoading='changeImportLoading'
                        :type='26'/>
          <span @click='exportData'>导出数据</span>
        </div>
      </el-col>
    </el-row>
    <div class='content'>
      <el-table
        ref='registerTable'
        row-key='id'
        v-loading='tableLoading'
        :data='tableData'
        style='width: 100%'
        border
        :header-cell-style='headerCellStyle'
        :reserve-selection='true'
        @selection-change='selectionChange'
        :row-style="rowStyle">
        <el-table-column type='selection' align='center' min-width='50'
                         :selectable='(row) => { return row.isReconciliation !== 1 }'/>
        <el-table-column label='委托商' prop='customerName' align='center' />
        <el-table-column label='结算类型' prop='settlementType' align='center'
                         :formatter='settlementTypeFormat' />
        <el-table-column label='港口/库房名称' prop='name' width="150" align='center' />
        <el-table-column label='台账月' prop='standingBookMonth' align='center' />
        <el-table-column label='作业时间' prop='taskDate' align='center' />
        <el-table-column label='品牌' prop='brand' align='center' />
        <el-table-column label='作业类型' prop='taskType' align='center' />
        <el-table-column label='作业数量' prop='taskNum' align='center' />
        <el-table-column label='结算方式' prop='settlementStyle' align='center'
                         :formatter='settlementStyleFormat' />
        <el-table-column label='税率（%）' prop='taxRate' width="90" align='center' />
        <el-table-column prop='taxContractPrice' label='含税合同价' width="90" align='center' show-overflow-tooltip/>
        <el-table-column prop='taxPreparePrice' label='含税预结算价' align='center' width="130" show-overflow-tooltip/>
        <el-table-column prop='difPrice' label='差价' align='center' show-overflow-tooltip/>
        <el-table-column label='是否生成对账单' prop='isReconciliation' align='center' width="150"
                         :formatter='isReconciliationFormat' />
        <el-table-column prop='actNo' label='对账单编号' width='160px' align='center'
                         show-overflow-tooltip/>
        <el-table-column prop='title' label='对账单标题' width='180px' align='center'
                         show-overflow-tooltip>
          <template slot-scope='scope'>
            {{ scope.row.title ? scope.row.title : '--' }}
          </template>
        </el-table-column>
        <el-table-column prop='actNoSub' label='原结算对账编号' width='160px' align='center'
                         show-overflow-tooltip/>
        <el-table-column prop='titleSub' label='原结算对账标题' width='160px' align='center'
                         show-overflow-tooltip/>
      </el-table>
      <div class='paginationContainer'>
        <el-pagination
          background
          :page-sizes='[10, 20, 30, 40]'
          layout='total, sizes, prev, pager, next, jumper'
          :total='total'
          @size-change='contractSizeChange'
          @current-change='contractCurrentChange'
          :current-page.sync='searchForm.page'
          :page-size='searchForm.rows'
        />
      </div>
    </div>

    <!-- 生成对账单 -->
    <clientStatement ref='clientStatementRef' @clearSelectedData='clearSelectedData' />
    <!-- 修改台账月 -->
    <modify-ledger-month ref='modifyLedgerMonthRef' @clearSelectedData='clearSelectedData' />
  </div>
</template>

<script>
import clientStatement
  from '@/views/settle/client-port-warehouse-settlement/components/clientStatement';
import ModifyLedgerMonth
  from '@/views/settle/client-port-warehouse-settlement/components/modifyLedgerMonth';
import {
  clientPortWarehouseSettlementAdd,
  clientPortWarehouseSettlementPage,
} from '@/service/warehouse';
import BatchImport from '@/components/batchImport';
import { getSessionStore } from '@/config/mUtils';
import { baseUrl } from '@/config/env';
import ImportStatement from "@/views/settle/entrust/components/import-statement.vue";
import {addSettlementFreight} from "@/service/basicfile";

export default {
  name: 'clientPortWarehouseSettlement',
  components: {
    ImportStatement,
    ModifyLedgerMonth,
    clientStatement,
    BatchImport,
  },
  data() {
    return {
      importLoading: false,
      searchForm: {
        customerName: '',
        name: '',
        settlementType: '',
        standingBookMonth: '',
        brand: '',
        isReconciliation: '',
        actNoSub: '',
        titleSub: '',
        page: 1,
        rows: 10,
      },
      defaultSearchForm: {},
      tableLoading: false,
      tableData: [],
      headerCellStyle: {
        'color': '#3B3B3B',
        'font-size': '13px',
        'height': '48px',
        'background': '#E8E8E8',
      },
      total: 0,
      settlementTypeOptions: [
        {
          value: 0,
          label: '库房',
        },
        {
          value: 1,
          label: '港口',
        },
      ],
      selectedData: [],
      settlement: '',
      uploadUrl: '/platform/settlement/consignorPortAndWarehouse/add/importExcel',
    };
  },
  mounted() {
    this.defaultSearchForm = JSON.parse(JSON.stringify(this.searchForm));
    // this.searchBtn();
  },
  methods: {
    /**
     * 生成对账单
     */
    generateStatement() {
      if (this.selectedData.length === 0) return this.$message.warning('请选择数据后生成对账单');
      let consignorFlag = false, // 供应商
        taxFlag = false, // 税率
        reconciliationFlag = false; // 是否生成对账单
      if (this.selectedData.length > 0) {
        const {
          consignorId,
          taxRate,
        } = this.selectedData[0];
        this.selectedData.forEach((item) => {
          if (item.consignorId !== consignorId) {
            consignorFlag = true;
          }
          if (item.taxRate !== taxRate) {
            taxFlag = true;
          }
          if (item.isReconciliation) {
            reconciliationFlag = true;
          }
        });
      }
      if (consignorFlag) return this.$message.warning('只能选择同一家委托商数据！');
      if (reconciliationFlag) return this.$message.warning('部分数据已生成对账单！');
      this.$refs.clientStatementRef.dialogOpen(this.selectedData);
    },
    // 结算类型格式化
    settlementTypeFormat(row, column, cellValue) {
      switch (cellValue) {
        case 0:
          return '库房';
        case 1:
          return '港口';
      }
    },
    // 结算方式格式化
    settlementStyleFormat(row, column, cellValue) {
      switch (cellValue) {
        case 0:
          return '预结算价';
        case 1:
          return '合同价';
      }
    },
    // 是否生成对账单格式化
    isReconciliationFormat(row, column, cellValue) {
      switch (cellValue) {
        case 0:
          return '否';
        case 1:
          return '是';
        case 2:
          return '部分生成';
      }
    },
    changeImportLoading(flag) {
      this.importLoading = flag;
    },
    // 查询
    searchBtn() {
      this.searchForm.page = 1;
      this.getTableData();
    },
    // 重置
    resetBtn() {
      this.searchForm = JSON.parse(JSON.stringify(this.defaultSearchForm));
    },
    //刷新补结算
    async refreshBtn() {
      this.tableLoading = true;
      const {
        status,
        message,
      } = await clientPortWarehouseSettlementAdd(this.searchForm);
      this.tableLoading = false;
      if (status !== 0) return this.$message.warning(message);
      await this.getTableData()
    },
    // 获取表格数据
    async getTableData() {
      this.tableLoading = true;
      const {
        status,
        message,
        data,
      } = await clientPortWarehouseSettlementPage(this.searchForm);
      this.tableLoading = false;
      if (status !== 0) return this.$message.warning(message);
      this.tableData = data.records;
      this.total = data.total;
    },
    /**
     * 删除
     * @param id 当前选中数据 id
     */
    deleteData(id) {
      this.$confirm('确认删除当前数据？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
        })
        .catch(() => {
        });
    },
    /**
     * 提交/批量提交
     * @param id 当前选中数据 id
     */
    batchSubmission(id) {
      this.$confirm('确认提交当前选中数据？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          console.log(id);
          this.selectedData = [];
          this.$refs.registerTable.clearSelection();
        })
        .catch(() => {
        });
    },
    rowStyle({ row }) {
      return this.selectedData.includes(row) ? { background: 'rgb(197 226 255)' } : {};
    },
    selectionChange(selectionRow) {
      this.selectedData = selectionRow;
      let customerName = '';
      const array = selectionRow.filter((item, index) => {
        if (index === 0) customerName = item.consignorName;
        return customerName !== item.consignorName;
      });
      // 筛选  供应商相同数据
      this.selectedData = selectionRow.filter(item => customerName === item.consignorName);
      let tipOne = true;
      array.forEach((value) => {
        // 只有使用表格原数据，才会生效   从表格原数据中赛选
        if (tipOne) {
          this.$message.warning('只能选择相同的委托商');
          tipOne = false;
        }
        this.$refs.registerTable.toggleRowSelection(this.tableData.find(item => value.id === item.id), false);
      });
    },
    contractSizeChange(row) {
      this.searchForm.rows = row;
      this.searchForm.page = 1;
      this.getTableData();
    },
    contractCurrentChange(page) {
      this.searchForm.page = page;
      this.getTableData();
    },
    clearSelectedData() {
      this.selectedData = [];
      this.$refs.registerTable.clearSelection();
      this.searchBtn();
    },
    download() {
      window.location.href = '/file/港口库房委托商结算导入模板.xlsx';
    },
    // 导出数据
    exportData() {
      let token = getSessionStore('token');
      let url = baseUrl + '/platform/settlement/consignorPortAndWarehouse/add/exportExcel?access_token='+token;
      const exportParams = {
        customerName: this.searchForm.customerName,
        name: this.searchForm.name,
        settlementType: this.searchForm.settlementType,
        standingBookMonth: this.searchForm.standingBookMonth,
        brand: this.searchForm.brand,
        isReconciliation: this.searchForm.isReconciliation,
      };
      window.exportExcel(url, exportParams, '港口库房委托商补结算');

    },
  },
};
</script>


<style lang='scss' scoped>
.mainContainer {
  width: 100%;
  padding: 20px 15px 0 15px;
  .nav {
    width: 100%;
    display: flex;
    align-items: center;
    flex-wrap: wrap;

    &Btn {
      display: flex;
      align-items: center;
      margin-bottom: 5px;
    }
  }

  .content {
    .paginationContainer {
      margin-right: auto;
      display: flex;
      align-items: center;
      margin-top: 10px;

      span {
        font-size: 13px;
      }
    }
  }
}
</style>
