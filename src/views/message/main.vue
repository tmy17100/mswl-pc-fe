<template>
  <div class="main">
    <div class="nav">
      <div class="navContainer">
        <p>类型：</p>
        <el-select v-model="typeIpt" size="mini" filterable style="width:150px" placeholder="请选择消息类型">
          <el-option v-for="item in typeOption" :key="item.label" :label="item.label" :value="item.value"/>
        </el-select>
      </div>
      <div class="navContainer" style="width: 230px">
        <p>紧急程度 ：</p>
        <el-select v-model="degreeIpt" size="mini" filterable style="width:150px" placeholder="请选择紧急程度">
          <el-option v-for="item in degreeOption" :key="item.label" :label="item.label" :value="item.value"/>
        </el-select>
      </div>
      <div class="navContainer" style="width: 450px">
        <p>时间：</p>
        <el-date-picker
          size="mini"
          v-model="timeIpt"
          type="datetimerange"
          value-format="yyyy-MM-dd HH:mm:ss"
          range-separator="至"
          start-placeholder="开始时间"
          end-placeholder="结束时间"/>
      </div>
      <div class="navContainer">
        <p>标题：</p>
        <el-input v-model="titleIpt" size="mini" style="width:150px" placeholder="请输入消息标题"/>
      </div>
      <div class="navContainer">
        <el-button size="small" class="searchBtn" @click="searchBtn">查询</el-button>
        <el-button size="small" class="resetBtn" @click="resetBtn">重置</el-button>
      </div>
    </div>
    <div class="tableContainer">
      <div>
        <el-table :data="tableData" @row-click="onclickRow" border stripe size="mini" v-loading="loading">
          <el-table-column label="序号" width="50" align="center">
            <div slot-scope="scope">{{scope.$index+1}}</div>
          </el-table-column>
          <el-table-column prop="signByName" label="签收人姓名"/>
          <el-table-column prop="typeName" label="类型"/>
          <!-- <el-table-column prop="msgContent" label="内容"/> -->
          <el-table-column prop="createTime" label="创建时间"/>
          <el-table-column prop="bz" label="备注"/>
        </el-table>
      </div>
      <div class="paginationContainer">
        <span>共{{total}}条</span>
        <el-pagination
          background
          :page-sizes="[10, 20, 30, 40]"
          layout="sizes,prev, pager, next,jumper"
          :total="total"
          @size-change="contractSizeChange"
          @current-change="contractCurrentChange"
          @prev-click="contractCurrentChange"
          @next-click="contractCurrentChange"
        />
      </div>
    </div>
    <el-dialog title="通知内容" :visible.sync="dialogVisible" :fullscreen="isFullScreen">
      <div>
        <span style="font-weight: bold;">【超期未对账】</span>
      </div>
      <el-table :data="tableData1" style="margin-bottom: 20px;">
        <el-table-column label="超过3个月" header-align="center">
          <el-table-column prop="conventionalVehicle" label="委托商常规车" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.conventionalVehicle"></div>
            </template>
          </el-table-column>
          <el-table-column prop="resourceVehicle" label="委托商资源车" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.resourceVehicle"></div>
            </template>
          </el-table-column>
          <el-table-column prop="warehouseYard" label="委托商库场及其他" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.warehouseYard"></div>
            </template>
          </el-table-column>
          <el-table-column prop="waterway" label="供应商水路" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.waterway"></div>
            </template>
          </el-table-column>
          <el-table-column prop="highway" label="供应商公路" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.highway"></div>
            </template>
          </el-table-column>
          <el-table-column prop="supperPort" label="供应商港口" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.supperPort"></div>
            </template>
          </el-table-column>
          <el-table-column prop="supperWarehouseYard" label="供应商库场及其他" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.supperWarehouseYard"></div>
            </template>
          </el-table-column>
        </el-table-column>
      </el-table>
      <el-table :data="tableData2" style="margin-bottom: 20px;">
        <el-table-column label="超过6个月" header-align="center">
          <el-table-column prop="conventionalVehicle" label="委托商常规车" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.conventionalVehicle"></div>
            </template>
          </el-table-column>
          <el-table-column prop="resourceVehicle" label="委托商资源车" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.resourceVehicle"></div>
            </template>
          </el-table-column>
          <el-table-column prop="warehouseYard" label="委托商库场及其他" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.warehouseYard"></div>
            </template>
          </el-table-column>
          <el-table-column prop="waterway" label="供应商水路" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.waterway"></div>
            </template>
          </el-table-column>
          <el-table-column prop="highway" label="供应商公路" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.highway"></div>
            </template>
          </el-table-column>
          <el-table-column prop="supperPort" label="供应商港口" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.supperPort"></div>
            </template>
          </el-table-column>
          <el-table-column prop="supperWarehouseYard" label="供应商库场及其他" cell-style="white-space: pre-line;">
            <template slot-scope="scope">
              <div v-html="scope.row.supperWarehouseYard"></div>
            </template>
          </el-table-column>
        </el-table-column>
      </el-table>
      <div>
        <span style="font-weight: bold;">【新增单位】</span>
      </div>
      <el-table :data="tableData3">
        <el-table-column prop="customerInfo" label="委托商">
          <template slot-scope="scope">
            <div v-html="scope.row.customerInfo"></div>
          </template>
        </el-table-column>
        <el-table-column prop="highwaySupplierInfo" label="水路供应商">
          <template slot-scope="scope">
            <div v-html="scope.row.highwaySupplierInfo"></div>
          </template>
        </el-table-column>
        <el-table-column prop="waterSupplierInfo" label="公路供应商">
          <template slot-scope="scope">
            <div v-html="scope.row.waterSupplierInfo"></div>
          </template>
        </el-table-column>
        <el-table-column prop="supplierPortOtherInfo" label="港口及其他供应商">
          <template slot-scope="scope">
            <div v-html="scope.row.supplierPortOtherInfo"></div>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import { messageList } from '@/service/message';
export default {
  components: {
  },

  data() {
    return {
      isFullScreen: true,
      tableData1: [],
      tableData2: [],
      tableData3: [],
      dialogVisible: false,
      typeIpt:'',
      degreeIpt:'',
      timeIpt:'',
      titleIpt:'',
      typeOption:[
        {value: 1,label: '计划消息'},
        {value: 2,label: '系统消息'},
        {value: 3,label: '签收消息'},
      ],
      degreeOption:[
        {value: 1,label: '一级'},
        {value: 2,label: '二级'},
        {value: 3,label: '三级'},
      ],
      tableData:[],
      loading: false,
      page:1,
      size:10,
      total:0,
    };
  },
  methods: {
    onclickRow(row) {
      const dataObj = JSON.parse(row.msgContent);
      // console.log(dataObj);
      this.tableData1 = Object.keys(dataObj['超期三个月']).length>0 ? [dataObj['超期三个月']] : [];
      this.tableData2 = Object.keys(dataObj['超期六个月']).length>0 ? [dataObj['超期六个月']] : [];
      this.tableData3 = Object.keys(dataObj['新增单位']).length>0 ? [dataObj['新增单位']] : [];
      this.dialogVisible = true;
    },
    resetBtn(){
      this.typeIpt='';
      this.degreeIpt='';
      this.timeIpt='';
      this.titleIpt='';
    },
    async getListData() {
      const res = await messageList({page: this.page, rows: this.size});
      console.log(res);
      if (res.status !== 0) return this.$message.error(res.message);
      
      this.tableData = res.data.records;
      this.total = res.data.total;
    },
    searchBtn(){
      this.page = 1;
      this.getListData();
    },
    contractSizeChange(sizes){
      this.size=sizes;
    },
    contractCurrentChange(page){
      this.page=page;
    },
  },
};
</script>



<style lang="scss" scoped>
.main{
  white-space: pre-wrap;
  height: calc(100vh - 60px);
  overflow-y: auto;
  width:100%;
  padding:22px 31px ;
  flex: 1;
  .nav{
    width:100%;
    display: flex;
    align-items: center;
    &Container{
      width:200px;
      display: flex;
      align-items: center;
      margin-right: 5px;
      p{
        font-size: 14px;
        color: rgba(16, 16, 16, 100);
      }
    }
    ::v-deep {
      label.el-form-item__label {
        font-weight: 500;
        color: #101010;
      }
    }
  }
  .tableContainer{
    width:100%;
    display: flex;
    flex-direction: column;
    margin-top: 30px;
    .paginationContainer{
      display: flex;
      align-items: center;
      margin: 20px 0;
      span{
        color:#101010;
        font-size: 13px;
      }
    }
  }
  ::v-deep{
    .el-table th>.cell{
      font-weight: 700!important;
    }
  }
}
</style>
