<template>
  <div v-if="pageState == 1" class="mainContainer">
    <div class="nav">
      <el-form :model="searchForm" label-width="120px" :inline="true">
        <el-form-item label="标题：">
          <el-input v-model="searchForm.title" size="mini" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item>
          <el-button size="small" class="searchBtn" @click="searchBtn">查询</el-button>
          <el-button size="small" class="resetBtn" @click="resetBtn">重置</el-button>
          <el-button size="small" class="searchBtn" @click="addBtn">新增</el-button>
        </el-form-item>
      </el-form>
    </div>
    <el-row>
      <el-col :span="24" style="text-align: end; font-size: 14px !important" class="exportButton">
        <div style="display: flex; justify-content: flex-end">
          <span @click="exportData">导出</span>
        </div>
      </el-col>
    </el-row>
    <div class="content">
      <el-table ref="registerTable" row-key="id" v-loading="tableLoading" :data="tableData" style="width: 100%" border :header-cell-style="headerCellStyle" @selection-change="selectionChange" :row-style="rowStyle">
        <el-table-column type="selection" align="center" width="50" />
        <el-table-column label="标题" prop="customer" />
        <el-table-column label="操作" fixed="right" width="300" align="center">
          <template slot-scope="scope">
            <el-button size="mini" class="searchBtn" @click="btnClick('info', scope.row)">详情 </el-button>
            <el-button size="mini" class="yellow-bg" @click="btnClick('edit', scope.row)">修改 </el-button>
            <el-button size="mini" class="resetBtn" @click="btnClick('delete', scope.row)">删除 </el-button>
            <el-button size="mini" class="yellow-bg" @click="btnClick('edit', scope.row)">修改标题 </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="paginationContainer">
        <el-pagination background :page-sizes="[10, 20, 30, 40]" layout="total, sizes, prev, pager, next, jumper" :total="total" @size-change="contractSizeChange" @current-change="contractCurrentChange" :current-page.sync="searchForm.page" :page-size="searchForm.rows" />
      </div>
    </div>
  </div>
  <div v-else-if="pageState == 2">
    <el-page-header title="" @back="goBack" content="计划表" style="margin: 10px 0">
      <template #content>
        <div>
          <el-button type="primary" size="mini" @click="handleChangeActiveState" v-if="!tableActiveState">编辑</el-button>
          <el-button type="success" size="mini" @click="handleChangeActiveState" v-if="tableActiveState">取消编辑</el-button>
          <el-button @click="handleClickSetBrand" type="primary" size="mini">设置品牌</el-button>
        </div>
      </template>
    </el-page-header>
    <el-table :data="tableData" :span-method="arraySpanMethod" style="width: 100%" size="small">
      <el-table-column :label="tableTitle" header-align="center">
        <template #header>
          <el-input v-model="tableTitle" v-if="tableActiveState" size="mini"></el-input>
          <span v-else>{{ tableTitle }}</span>
        </template>
        <el-table-column label="按航线分-计划运里" header-align="center">
          <el-table-column label="序号" type="index" header-align="center" align="center" width="100"></el-table-column>
          <el-table-column label="航线" header-align="center" prop="route" align="center">
            <template slot-scope="scope">
              <el-input v-model="scope.row.route" v-if="tableActiveState && scope.$index != tableData.length - 1 && scope.$index != tableData.length - 2" size="mini"></el-input>
              <span v-else>{{ scope.row.route }}</span>
            </template>
          </el-table-column>
          <el-table-column label="数量" header-align="center" prop="number" align="center"></el-table-column>
        </el-table-column>
        <el-table-column label="按品牌分-计划运里" header-align="center">
          <el-table-column :label="index + 1 + ''" header-align="center" v-for="(item, index) in brandHeaders">
            <el-table-column :label="item.name" header-align="center" :prop="item.prop" align="center">
              <template slot-scope="scope">
                <el-input v-model="scope.row[item.prop]" @input="handleInputPlan($event, scope, item.prop)" v-if="tableActiveState && scope.$index != tableData.length - 1 && scope.$index != tableData.length - 2" size="mini"></el-input>
                <span v-else>{{ scope.row[item.prop] }}</span>
              </template>
            </el-table-column>
          </el-table-column>
        </el-table-column>
        <el-table-column label="备注" prop="notes" header-align="center" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.notes" v-if="tableActiveState && scope.$index != tableData.length - 1 && scope.$index != tableData.length - 2" size="mini"></el-input>
            <span v-else>{{ scope.row.notes }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" header-align="center" align="center" width="180">
          <template slot-scope="scope">
            <el-button v-if="scope.$index != tableData.length - 1 && scope.$index != tableData.length - 2" @click="handleClickInsertPlan(scope)" type="primary" size="mini">添加</el-button>
            <el-button v-if="scope.$index != tableData.length - 1 && scope.$index != tableData.length - 2" @click="handleClickDeletePlan(scope)" type="danger" size="mini">删除</el-button>
          </template>
        </el-table-column>
      </el-table-column>
    </el-table>
    <!-- 设置品牌 -->
    <el-drawer :visible.sync="drawer" title="设置品牌" :size="600">
      <el-row v-for="(item, index) in brandHeaders" :key="index" :gutter="20" style="margin-bottom: 10px">
        <el-col :span="10">
          <div style="display: flex; font-size: 12px; align-items: center; margin-left: 10px">
            <span>品牌名：</span>
            <el-input v-model="item.name" placeholder="请输入品牌名" size="mini" style="flex: 1"></el-input>
          </div>
        </el-col>
        <el-col :span="10">
          <div style="display: flex; font-size: 12px; align-items: center">
            <span>品牌标识：</span>
            <el-input v-model="item.prop" placeholder="请输入品牌标识" size="mini" style="flex: 1"></el-input>
          </div>
        </el-col>
        <el-col :span="4">
          <el-button @click="handleClickInsertBrand(index)" size="mini" type="primary" icon="el-icon-plus" circle></el-button>
          <el-button @click="handleClickDeleteBrand(index)" size="mini" type="danger" icon="el-icon-delete" circle></el-button>
        </el-col>
      </el-row>
    </el-drawer>
  </div>
  <div v-else>error</div>
</template>

<script>
  export default {
    data() {
      return {
        tableLoading: false,
        searchForm: {
          title: '',
          page: 1,
          rows: 10,
        },
        headerCellStyle: {
          'color': '#3B3B3B',
          'font-size': '13px',
          'height': '48px',
          'background': '#E8E8E8',
        },
        selectedData: [],
        total: 0,
        tableTitle: '2024年民生物流商品车滚装板块 年度总计划表',
        brandHeaders: [{ name: '', prop: '' }],
        tableData: [
          { route: '', number: '', notes: '' },
          { route: '下水小计', number: '', caft: '', calk: '', notes: '' },
          { route: '品牌占比', number: '', caft: '', calk: '', notes: '' },
        ],
        tableActiveState: false,
        drawer: false,
        pageState: 2, // 1 - 主页面   2 - 编辑页面
      };
    },
    methods: {
      searchBtn() {},
      resetBtn() {},
      addBtn() {},
      exportData() {},
      btnClick(type) {},
      goBack() {
        // console.log('go back');
        this.$emit('changePage', 1);
      },
      rowStyle({ row }) {
        return this.selectedData.includes(row) ? { background: 'rgb(197 226 255)' } : {};
      },
      selectionChange(selectionRow) {
        this.selectedData = selectionRow;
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
      handleChangeActiveState() {
        this.tableActiveState = !this.tableActiveState;
        // console.log(this.tableData);
      },
      handleClickSetBrand() {
        this.drawer = true;
      },
      handleClickInsertBrand(index) {
        // console.log(index);
        this.brandHeaders.splice(index + 1, 0, { name: '', prop: '' });
      },
      handleClickDeleteBrand(index) {
        this.brandHeaders.splice(index, 1);
        if (!(this.brandHeaders.length > 0)) {
          this.brandHeaders.splice(0, 0, { name: '', prop: '' });
        }
      },
      handleClickInsertPlan(scope) {
        // console.log(scope);
        this.tableData.splice(scope.$index + 1, 0, {});
      },
      handleClickDeletePlan(scope) {
        this.tableData.splice(scope.$index, 1);
        if (!(this.tableData.length > 2)) {
          this.tableData.splice(0, 0, {});
        }
      },
      arraySpanMethod({ row, column, rowIndex, columnIndex }) {
        if (rowIndex === this.tableData.length - 1 || rowIndex === this.tableData.length - 2) {
          if (columnIndex === 0) {
            return [0, 0];
          } else if (columnIndex === 1) {
            return [1, 2];
          }
        }
      },
      handleInputPlan(value, scope, col) {
        this.countTotals();
      },
      countTotals() {
        this.tableData.forEach((row, i) => {
          if (i != this.tableData.length - 1 && i != this.tableData.length - 2) {
            let num = 0;
            Object.keys(row).forEach(colKey => {
              if (colKey != 'route' && colKey != 'number' && colKey != 'notes') {
                if (Boolean(Number(row[colKey]))) num += Number(row[colKey]);
              }
            });
            this.tableData[i]['number'] = num;
          }
        });

        let numberAddTo = 0;
        this.tableData.forEach((row, i) => {
          if (i != this.tableData.length - 1 && i != this.tableData.length - 2) numberAddTo += Number(row['number']);
        });
        this.tableData[this.tableData.length - 2]['number'] = numberAddTo;

        this.brandHeaders.forEach(rowCol => {
          let colAddTo = 0;
          this.tableData.forEach((row, i) => {
            if (i != this.tableData.length - 1 && i != this.tableData.length - 2) {
              if (Boolean(Number(row[rowCol.prop]))) colAddTo += Number(row[rowCol.prop]);
            }
          });
          this.tableData[this.tableData.length - 2][rowCol.prop] = colAddTo;
        });
      },
    },
  };
</script>

<style lang="scss" scoped>
</style>
