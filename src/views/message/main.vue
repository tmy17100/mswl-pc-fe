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
        <el-table :data="tableData" border stripe size="mini" v-loading="loading">
          <el-table-column label="序号" width="50" align="center">
            <div slot-scope="scope">{{scope.$index+1}}</div>
          </el-table-column>
          <el-table-column prop="type" label="类型"/>
          <el-table-column prop="degree" label="紧急程度"/>
          <el-table-column prop="time" label="时间"/>
          <el-table-column prop="title" label="标题"/>
          <el-table-column prop="content" label="标题"/>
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
  </div>
</template>

<script>
export default {
  components: {
  },

  data() {
    return {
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
      tableData:[
        {type:'计划消息',degree:'一级',time:'2021-9-14 18:07:06',title:'标题111',content:'内容111111111111'},
        {type:'系统消息',degree:'二级',time:'2021-9-14 18:07:06',title:'标题222',content:'内容222222222222'},
        {type:'签收消息',degree:'三级',time:'2021-9-14 18:07:06',title:'标题333',content:'内容333333333333'},
      ],
      loading: false,
      page:1,
      size:10,
      total:0,
    };
  },
  methods: {
    resetBtn(){
      this.typeIpt='';
      this.degreeIpt='';
      this.timeIpt='';
      this.titleIpt='';
    },
    searchBtn(){
      this.page = 1;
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
  width:100%;
  padding:22px 31px ;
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
