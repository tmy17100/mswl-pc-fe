<template>
  <div class='massLoss-list'>
    <div class='nav'>
      <el-form :model='searchForm' label-width='110px' :inline='true'
               class='demo-form-inline flex1' ref='searchForm'>
        <el-form-item label='台账月：'>
          <el-input v-model='searchForm.standingBookMonth' size='mini'
                    placeholder='请输入台账月'></el-input>
        </el-form-item>
        <el-form-item label='委托商：'>
          <el-input v-model='searchForm.consignorName' size='mini'
                    placeholder='请输入委托商名称'></el-input>
        </el-form-item>
        <el-form-item label='运单类型：'>
          <el-select v-model="searchForm.stateIpt" filterable size="mini" style="width:150px" placeholder="请选择">
            <el-option v-for="item in stateOption" :key="item.label" :label="item.label" :value="item.value"/>
          </el-select>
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
          <el-table-column prop='standingBookMonth' label='台账月' align='center' min-width='100px' />
          <el-table-column prop='consignorName' label='委托商' align='center' min-width='80px' />
          <el-table-column prop='departurePlace' label='运单类型' align='center' min-width='100px' />
          <el-table-column prop='departurePort' label='业务数量' align='center' min-width='100px' />
          <el-table-column prop='arrivePort' label='结算部交单数量' align='center' min-width='150px' />
          <el-table-column prop='arrivePlace' label='收入结算数量' align='center' min-width='150px' />
          <el-table-column prop='srRate' label='供应商交单数量' align='center' min-width='150px' />
          <el-table-column prop='taxSrPrice' label='支出结算数量' align='center' min-width='150px' />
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
      stateOption:[
        {value:'',label:'全部',},
        {value:1,label:'电子运单'},
        {value:2,label:'无运单'},
        {value:3,label:'纸质运单'},
      ],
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
