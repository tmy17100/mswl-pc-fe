<template>
  <div class="operate-list">
    <div class="nav">
      <el-form :inline="true" :model="operateForm" class="operate-form-inline">
        <el-form-item label="操作人:">
          <el-input v-model="operateForm.user" size='mini' placeholder="单行输入"></el-input>
        </el-form-item>
        <el-form-item label="操作类型:">
          <el-input v-model="operateForm.type" size='mini' placeholder="单行输入"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size='small' class="searchBtn" @click="searchBtn">查询</el-button>
          <el-button type="primary" size='small' class="resetBtn" @click="resetBtn">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="content">
      <div class="tableContent">
        <el-table
          v-loading = "tableLoading"
          :data="tableData"
          border
          style="width: 100%"
          :header-cell-style='headerCellStyle'
          >
          <el-table-column align="center" prop="name" label="操作人" />
          <el-table-column align="center" prop="type" label="操作类型" />
          <el-table-column align="center" prop="statistics" label="统计次数" />
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "index.vue",
  data() {
    return {
      operateForm: {
        user: '',
        type: '',
        row: 10,
      },
      tableData: [{
        name: 'Yyqx',
        type: '新增',
        statistics: 1,
      }, {
        name: 'Wy',
        type: '删除',
        statistics: 3,
      }, {
        name: 'Wjk',
        type: '修改',
        statistics: 5,
      }],
      headerCellStyle: {
        'color': '#3B3B3B',
        'font-size': '13px',
        'height': '48px',
        'background': '#E8E8E8',
      },
      tableLoading: false,
      defaultOperateForm: {},
    }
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
      margin: 0 100px 20px 100px;

      .el-input {
        width: 170px;
      }

      .el-form-item__label {
        font-weight: 500;
        color: #101010;
      }

      .el-form-item{
        margin-right: 150px;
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
