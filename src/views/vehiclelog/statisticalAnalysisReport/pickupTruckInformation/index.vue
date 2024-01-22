<template>
  <div class="operate-list">
    <div class="nav">
      <el-form  :inline="true" :model="searchForm">
        <el-form-item label="委托单位:" >
          <el-input v-model="searchForm.empNm" size='mini' placeholder="请输入委托单位"/>
        </el-form-item>
        <el-form-item label="类别:" >
          <el-input v-model="searchForm.operateType" size='mini' placeholder="请输入类别"/>
        </el-form-item>
        <el-form-item label="水运起运日期：" prop="startDate">
          <el-date-picker
            v-model="searchForm.startDate"
            size="mini"
            type="date"
            style='width:170px'
            value-format="yyyy-MM-dd"
            placeholder="请选择有效开始时间" />
        </el-form-item>
        <el-form-item label="水运完成日期：" prop="endDate">
          <el-date-picker
            v-model="searchForm.endDate"
            size="mini"
            type="date"
            style='width:170px'
            value-format="yyyy-MM-dd"
            placeholder="请选择有效结束时间"/>
        </el-form-item>
        <el-form-item label='交车日期：'>
          <el-date-picker v-model='searchForm.endDate' type='daterange' align='right'
                          size='mini' range-separator='-' value-format='yyyy-MM-dd'
                          style='width:250px'
                          start-placeholder='开始日期' end-placeholder='结束日期'>
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button size='small' class='searchBtn' @click='searchBtn'>查询</el-button>
          <el-button size='small' class='resetBtn' @click='resetBtn'>重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <el-row>
      <el-col :span='24' style='text-align: end;font-size: 14px!important;' class='exportButton'>
        <span @click='exportData'>导出数据</span>
      </el-col>
    </el-row>
    <div class="content">
      <div class="tableContent">
        <el-table
          v-loading = "tableLoading"
          :data="tableData"
          border
          style="width: 100%"
          :header-cell-style='headerCellStyle'
          :row-style="rowStyle"
        >
          <el-table-column type="selection" align="center" width="50" />
          <el-table-column align="center" prop="empNm" label="委托单位" />
          <el-table-column align="center" prop="operateType" label="品牌" />
          <el-table-column align="center" prop="count" label="类别" />
          <el-table-column align="center" prop="count" label="总运量" />
          <el-table-column align="center" prop="count" label="民生运量（全程）" />
          <el-table-column align="center" prop="count" label="非民生运量（全程）" />
          <el-table-column align="center" prop="count" label="民生与非民生中转运量" />
          <el-table-column label="操作" width="150" align="center" fixed="right">
            <template slot-scope="scope">
              <el-button size='small' class='searchBtn' type="primary" @click='detailClick'>详情</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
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
</template>

<script>
export default {
  name: "index.vue",
  data() {
    return {
      searchForm: {
        empNm: '',
        operateType: '',
        page: 1,
        rows: 10,
      },
      total: 0,
      tableData: [],
      headerCellStyle: {
        'color': '#3B3B3B',
        'font-size': '13px',
        'height': '48px',
        'background': '#E8E8E8',
      },
      tableLoading: false,
    }
  },
  mounted() {
    this.defaultSearchForm = JSON.parse(JSON.stringify(this.searchForm));
  },
  methods:{
    // 查询
    searchBtn() {
      this.searchForm.page = 1;
      this.getTableData();
    },
    // 重置
    resetBtn() {
      this.searchForm = JSON.parse(JSON.stringify(this.defaultSearchForm));
      this.shippingDate = ['', ''];
    },
    // 获取表格数据

    //详情
    detailClick(){

    },
    //导出数据
    exportData(){

    },
    rowStyle({ row }) {
      return this.selectedData.includes(row) ? { background: 'rgb(197 226 255)' } : {};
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

<style scoped>
.operate-list{
  padding: 20px 15px 0 20px;
  height: 100%;
  .nav {
    display: flex;
    overflow: hidden;
    margin-left: 20px;

    .el-input {
      width: 170px;
    }

    .el-form-item__label {
      font-weight: 500;
      color: #101010;
    }

    .searchBtn resetBtn{
      font-size: 12px;
      color: rgba(51, 84, 131, 100);
      font-weight: 500;
    }
  }
  .tableContent {
    margin: 10px 0 30px 0;
  }


}

</style>
