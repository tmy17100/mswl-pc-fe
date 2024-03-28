<template>
  <div v-if="pageState === 2" class="mainContainer" v-loading="tableLoading">
    <el-page-header title="" @back="goBack" style="margin: 10px 0">
    </el-page-header>
    <el-table :data="tableData" :span-method="arraySpanMethod" v-if="showTable" style="width: 100%" size="small" ref="tableData">
      <el-table-column :label="tableTitle" header-align="center">
        <template #header>
          <!--          <el-input v-model="tableTitle" v-if="tableActiveState" size="mini"></el-input>-->
          <span>{{ tableTitle }}</span>
        </template>
        <el-table-column label="按航线分-计划运里" header-align="center">
          <el-table-column label="序号" type="index" header-align="center" align="center" width="100"></el-table-column>
          <el-table-column label="航线" header-align="center" prop="route" align="center">
            <template slot-scope="scope">
              <el-input v-model="scope.row.route" v-if="scope.row.inputShow && scope.$index === activeRowIndex || tableActiveState && scope.$index != tableData.length - 1 && scope.$index != tableData.length - 2" size="mini"></el-input>
              <span v-else>{{ getFormattedRoute(scope.row)}}</span>
            </template>
          </el-table-column>
          <el-table-column label="数量" header-align="center" prop="number" align="center"></el-table-column>
        </el-table-column>
        <el-table-column label="按品牌分-计划运里" header-align="center">
          <el-table-column :label="index + 1 + ''" header-align="center" v-for="(item, index) in brandHeaders">
            <el-table-column :label="item.name" header-align="center" :prop="item.prop" align="center">
              <template slot-scope="scope">
                <el-input v-model="scope.row[item.prop]" @input="handleInputPlan($event, scope, item.prop)" v-if="scope.row.inputShow && scope.$index === activeRowIndex ||tableActiveState && scope.$index != tableData.length - 1 && scope.$index != tableData.length - 2" size="mini"></el-input>
                <span v-else>{{ scope.row[item.prop] }}</span>
              </template>
            </el-table-column>
          </el-table-column>
        </el-table-column>
        <el-table-column label="备注" prop="notes" header-align="center" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.notes" v-if="scope.row.inputShow && scope.$index === activeRowIndex || tableActiveState && scope.$index != tableData.length - 1 && scope.$index != tableData.length - 2" size="mini"></el-input>
            <span v-else>{{ scope.row.notes }}</span>
          </template>
        </el-table-column>
      </el-table-column>
    </el-table>
  </div>
  <!--  <div v-else>error</div>-->
</template>

<script>
import {
  getComment,
  getTableDatas,
} from "@/service/vehiclelog";

export default {
  props: {
    rowData: Object,
    tableName: String,
    fieldName: String,
    default: () => {
      return {
        title: 'title'
      };
    },
  },
  data() {
    return {
      planType: 0,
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
      tableTitle: '',
      brandHeaders: [{ name: '', prop: '' }],
      tableData: [
        { route: '', number: '', notes: '' },
        { route: '下水小计', number: '', caft: '', calk: '', notes: '' },
        { route: '品牌占比', number: '', caft: '', calk: '', notes: '' },
      ],
      showTable: false,
      tableActiveState: false,
      inputShow: false,
      btnState: false,
      isNew: false,
      pageState: 2, // 1 - 主页面   2 - 编辑页面
      activeRowIndex: '',
      brandNames: '',
      brandIds: '',
      title: this.rowData.title,
      dataSource: ''
    };
  },
  mounted() {
    this.getType()
    this.getTableData()
    this.tableTitle = this.title
  },
  methods: {
    typeFun(val) {
      this.planType = val;
      this.getType()
      this.getTableData()
    },

    //获取品牌名称及标识
    async getType() {
      this.importLoading = true
      const obj = {
        tableName: this.$props.tableName
      }
      const res = await getComment(obj)
      if (res.status == -1) return this.$message.warning(res.message);
      this.importLoading = false
      this.brandHeaders = res.data.map((item) => {
        return {
          prop: item.column,
          name: item.comment,
        }
      })
    },
    //获取表格数据
    async getTableData() {
      this.tableLoading = true
      const obj = {
        tableName: this.$props.tableName
      }
      const res = await getTableDatas(obj)
      if (res.status == -1) return this.$message.warning(res.message);
      if(res.data.length > 0){
        const data = res.data.map(item=>({
          'notes': item.create_bz,
          ...item
        }))
        this.tableData = data.concat(this.tableData.slice(-2))
      }
      setTimeout(()=>{
        this.countTotals()
        this.tableLoading = false
        this.showTable = true
      },1000)
    },
    getFormattedRoute(row) {
      if (row.route === '下水小计' || row.route === '上水小计') {
        return this.$props.fieldName === 'launchedName'  ? '下水小计' : '上水小计';
      }
      return row.route;
    },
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
            if (colKey != 'route' && colKey != 'number'  && colKey!= 'id' && colKey!= 'notes' && colKey !='create_time'
              && colKey !='create_by' && colKey !='create_bz' && colKey !='isShow' && colKey !='inputShow') {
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
.mainContainer {
  .tabs {
    float: left;
    margin-left: 20px;
    margin-top: 2px;
    display: flex;
    justify-content: space-between;
    width: 160px;
    margin-bottom: 20px;

    div {
      //background: #ccc;
      width: 90px;
      height: 30px;
      line-height: 30px;
      color: #48599e;
      text-align: center;
      font-size: 13px;
      cursor: pointer;
      border: 1px solid #48599e;
      font-weight: 700;
      transition: all 0.3s;
    }

    .left {
      border-top-left-radius: 10px;
      border-bottom-left-radius: 10px;
    }

    .right {
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }

    .active {
      background: #48599e;
      color: #fff;
    }
  }

  .btn {
    margin-left: 10px;
  }
}
</style>
