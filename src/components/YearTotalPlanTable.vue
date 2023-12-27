<template>
  <div>
    <el-page-header title="" content="计划表" style="margin: 10px 0">
      <template #content>
        <div>
          <el-button type="primary" size="mini" @click="handleChangeActiveState" v-if="!tableActiveState">编辑</el-button>
          <el-button type="success" size="mini" @click="handleChangeActiveState" v-if="tableActiveState">取消编辑</el-button>
          <el-button type="primary" size="mini">修改品牌</el-button>
        </div>
      </template>
    </el-page-header>
    <el-table :data="tableData" style="width: 100%" size="small">
      <el-table-column :label="tableTitle" header-align="center">
        <template #header>
          <el-input v-model="tableTitle" v-if="tableActiveState" size="mini"></el-input>
          <span v-else>{{ tableTitle }}</span>
        </template>
        <el-table-column label="按航线分-计划运里" header-align="center">
          <el-table-column label="序号" type="index" header-align="center" align="center"></el-table-column>
          <el-table-column label="航线" header-align="center" prop="route" align="center">
            <template slot-scope="scope">
              <el-input v-model="scope.row.route" v-if="tableActiveState" size="mini"></el-input>
              <span v-else>{{ scope.row.route }}</span>
            </template>
          </el-table-column>
          <el-table-column label="数量" header-align="center" prop="number" align="center">
            <template slot-scope="scope">
              <el-input v-model="scope.row.number" v-if="tableActiveState" size="mini"></el-input>
              <span v-else>{{ scope.row.number }}</span>
            </template>
          </el-table-column>
        </el-table-column>
        <el-table-column label="按品牌分-计划运里" header-align="center">
          <el-table-column :label="index + 1" header-align="center" v-for="(item, index) in brandHeaders">
            <el-table-column :label="item.label" header-align="center" :prop="item.prop" align="center">
              <template slot-scope="scope">
                <el-input v-model="scope.row[item.prop]" v-if="tableActiveState" size="mini"></el-input>
                <span v-else>{{ scope.row[item.prop] }}</span>
              </template>
            </el-table-column>
          </el-table-column>
        </el-table-column>
        <el-table-column label="备注" prop="notes" header-align="center" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.notes" v-if="tableActiveState" size="mini"></el-input>
            <span v-else>{{ scope.row.notes }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" header-align="center" align="center" width="180">
          <template slot-scope="scope">
            <el-button type="primary" size="mini">添加</el-button>
            <el-button type="danger" size="mini">删除</el-button>
          </template>
        </el-table-column>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        tableTitle: '2024年民生物流商品车滚装板块 年度总计划表',
        brandHeaders: [
          { label: '长安福特', prop: 'caft' },
          { label: '长安林肯', prop: 'calk' },
        ],
        tableData: [{ route: '渝-宜', number: '0', caft: '1500', calk: '5500', notes: '外贸车' }],
        tableActiveState: false,
      };
    },
    methods: {
      handleChangeActiveState() {
        this.tableActiveState = !this.tableActiveState;
      },
    },
  };
</script>

<style lang="scss" scoped></style>
