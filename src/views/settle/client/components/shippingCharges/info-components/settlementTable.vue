<template>
  <div>
    <div class='operationTable' style='margin-top:0;'>
      <el-table
        :data='tableData'
        v-loading='tableLoading'
        border
        script
      >
        <el-table-column prop='batchNumber' label='批次号' min-width='100' align='center'
                         show-overflow-tooltip />
        <el-table-column prop='waybillNo' label='运单号' min-width='120' align='center'
                         show-overflow-tooltip />
        <el-table-column prop='frameNumber' label='车架号' min-width='150' align='center'
                         show-overflow-tooltip />
        <el-table-column label='运输方式' min-width='120' align='center' show-overflow-tooltip>
          <template slot-scope='scope'>
            {{ scope.row.transportationTerms === 1 ? '公路' : '水路' }}
          </template>
        </el-table-column>
        <el-table-column prop='brandName' label='品牌' align='center' show-overflow-tooltip />
        <el-table-column prop='modelName' label='型号' align='center' show-overflow-tooltip />
        <el-table-column label='起始地' min-width='150' align='center' show-overflow-tooltip>
          <template slot-scope='scope'>
            {{
              scope.row.departurePlaceType == 1 ? scope.row.departurePlace : scope.row.departurePort
            }}
          </template>
        </el-table-column>
        <el-table-column label='交车地' min-width='150' align='center' show-overflow-tooltip>
          <template slot-scope='scope'>
            {{
              scope.row.arrivePlaceType == 1 ?
                scope.row.arrivePlace : scope.row.arrivePort
            }}
          </template>
        </el-table-column>
        <el-table-column prop='standingBookMonth' label='台账月' min-width='100'
                         align='center' show-overflow-tooltip />
        <el-table-column v-if='settlement === 1' prop='taxContractPrice' label='含税合同价'
                         align='center' show-overflow-tooltip />
        <el-table-column v-else prop='taxPreparePrice' label='含税预结算价' align='center'
                         show-overflow-tooltip />
        <el-table-column v-if='settlement === 1' prop='contractPrice' width='120' label='不含税合同价'
                         align='center' show-overflow-tooltip />
        <el-table-column v-else prop='preparePrice' width='120' label='不含税预结算价' align='center'
                         show-overflow-tooltip />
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
  import { getPageListSCFI } from '@/service/getData';

  export default {
    name: 'settlementTable',
    data() {
      return {
        queryForm: {
          id: '',
          type: 1,
          page: 1,
          rows: 10,
        },
        tableData: [], // 表格数据
        tableLoading: false, // 表格 loading
        tableTotal: 0,
        settlement: '',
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
        } = await getPageListSCFI(this.queryForm);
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
