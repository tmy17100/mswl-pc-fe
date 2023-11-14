<template>
  <div class='massLoss-list'>
    <div class='nav'>
      <el-form :model='searchForm' label-width='110px' :inline='true'
               class='demo-form-inline flex1' ref='searchForm'>
        <el-form-item label='板块：'>
          <el-input v-model='searchForm.plate' size='mini'
                    placeholder='请输入台账月'></el-input>
        </el-form-item>
        <el-form-item label='交车时间：'>
          <el-input v-model='searchForm.standingBookMonth' size='mini'
                    placeholder='请输入台账月'></el-input>
        </el-form-item>
        <el-form-item label='计划时间：'>
          <el-input v-model='searchForm.consignorName' size='mini'
                    placeholder='请输入委托商名称'></el-input>
        </el-form-item>
        <el-form-item label='委托单位：'>
          <el-input v-model='searchForm.supplierName' size='mini' placeholder='请输入供应商名称'></el-input>
        </el-form-item>
        <el-form-item label='运输方式：'>
          <el-input v-model='searchForm.supplierName' size='mini' placeholder='请输入供应商名称'></el-input>
        </el-form-item>
        <el-form-item>
          <el-button size='small' class='searchBtn' @click='searchBtn'>查询</el-button>
          <el-button size='small' class='resetBtn' @click='resetBtn'>重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!--    <el-row>-->
    <!--      <el-col :span='24' style='text-align: end;font-size: 14px!important;' class='exportButton'>-->
    <!--        <span @click='exportData'>导出数据</span>-->
    <!--      </el-col>-->
    <!--    </el-row>-->
    <div class='content'>
      <div class='tableContainer'>
        <el-table
          v-loading='tableLoading'
          :data='tableData'
          style='width: 100%'
          border
          :header-cell-style='headerCellStyle'
        >
          <el-table-column prop='standingBookMonth' label='品牌' align='center' min-width='100px' />
          <el-table-column prop='consignorName' label='运输方式' align='center' min-width='100px' />
          <el-table-column prop='consignorName' label='统计总数量' align='center' min-width='100px' />
          <el-table-column prop='consignorName' label='统计总金额' align='center' min-width='100px' />
          <el-table-column label='进港环节' align='center' min-width='100px'>
            <el-table-column prop='departurePlace' label='线路' align='center' min-width='100px' />
            <el-table-column prop='standingBookMonth' label='数量' align='center' min-width='100px' />
            <el-table-column prop='departurePort' label='数量占比' align='center' min-width='100px' />
            <el-table-column prop='arrivePort' label='平均价' align='center' min-width='100px' />
          </el-table-column>
          <el-table-column label='水运环节' align='center' min-width='100px'>
            <el-table-column prop='departurePlace' label='线路' align='center' min-width='100px' />
            <el-table-column prop='standingBookMonth' label='数量' align='center' min-width='100px' />
            <el-table-column prop='departurePort' label='数量占比' align='center' min-width='100px' />
            <el-table-column prop='taxZxPrice' label='运费' align='center' min-width='100px' />
            <el-table-column prop='arrivePort' label='平均价' align='center' min-width='100px' />
          </el-table-column>
          <el-table-column label='末端公路' align='center' min-width='100px'>
            <el-table-column prop='departurePlace' label='线路' align='center' min-width='100px' />
            <el-table-column prop='standingBookMonth' label='数量' align='center' min-width='100px' />
            <el-table-column prop='departurePort' label='数量占比' align='center' min-width='100px' />
            <el-table-column prop='taxZxPrice' label='运费' align='center' min-width='100px' />
            <el-table-column prop='arrivePort' label='平均价' align='center' min-width='100px' />
          </el-table-column>
          <el-table-column prop='standingBookMonth' label='合计' align='center' min-width='100px' />
        </el-table>
      </div>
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
  </div>
</template>
<script>
export default {
  data(){
    return{
      searchForm: {
        standingBookMonth: '',
        consignorName: ''
      },
      tableLoading: false,
      tableData: [],
      headerCellStyle: {
        'color': '#3B3B3B',
        'font-size': '13px',
        'height': '48px',
        'background': '#E8E8E8',
      },
      total: 0,
    }
  },
  methods:{
    //查询
    searchBtn(){

    },
    //重置
    resetBtn(){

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
  }
}
</script>


<style scoped lang="scss">

</style>
