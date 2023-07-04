<template>
  <div>
    <div class='operationTable' style='margin-top:0'>
      <el-table
        :data='tableData'
        v-loading='tableLoading'
        border
        script
      >
        <el-table-column label='序号' align='center' type='index' />
        <el-table-column prop='type' label='费用编号' align='center' />
        <el-table-column prop='remark2' label='费用类型' align='center' />
        <el-table-column prop='batch' label='费用说明' align='center' />
        <el-table-column prop='price' label='费用时间' align='center' />
        <el-table-column prop='taxRate' label='税率(%)' align='center' />
        <el-table-column prop='costAmount' label='含税价' align='center' />
        <el-table-column prop='excludingTaxAmount' label='不含税价' align='center' />
        <el-table-column prop='remark' label='说明' align='center' />
      </el-table>
    </div>
    <div class='paginationContainer'
         style='display: flex;align-items: center;padding: 10px 20px;'>
      <span>共{{ tableTotal }}条</span>
      <el-pagination
        background
        :page-sizes='[10, 20, 30, 40]'
        layout='sizes,prev, pager, next,jumper'
        :total='tableTotal'
        @size-change='tableSizeChange'
        @current-change='tableCurrentChange'
        @prev-click='tableCurrentChange'
        @next-click='tableCurrentChange'
      />
    </div>
  </div>
</template>

<script>
  import { getPageListSOCI } from '@/service/getData';

  export default {
    name: 'settlementTable',
    data() {
      return {
        queryForm: {
          id: '',
          page: 1,
          rows: 10,
        },
        tableData: [], // 表格数据
        tableLoading: false, // 表格 loading
        tableTotal: 0,
      };
    },
    methods: {
      async getList(id) {
        this.tableLoading = true;
        this.queryForm.id = id;
        const {
          status,
          message,
          data,
        } = await getPageListSOCI(this.queryForm);
        this.tableLoading = false;
        if (status !== 0) return this.$message.warning(message);
        this.tableData = data ? data.records : [];
        this.tableTotal = data ? data.total : 0;
      },
      tableSizeChange(size) {
        this.queryForm.rows = size;
        this.getList();
      },
      tableCurrentChange(page) {
        this.queryForm.page = page;
        this.getList();
      },
    },
  };
</script>

<style lang='scss' scoped>
  .baseInfo {
    display: flex;
    flex-direction: column;

    &Title {
      display: flex;
      align-items: flex-end;

      p {
        font-weight: 700;
        font-size: 14px;
        color: rgba(51, 136, 255, 1);
        margin-left: 10px;
      }
    }

    &Content {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 20px 23px 0 23px;

      &Item {
        margin-bottom: 20px;

        .imgContainer {
          display: flex;
          align-items: center;
        }

        .span1 {
          font-weight: 700;
        }

        span {
          font-size: 14px;
        }

        .specialOne {
          width: 50%;
        }
      }

      .specialItem {
        display: flex;
      }
    }
  }
</style>
