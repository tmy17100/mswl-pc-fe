<template>
  <!--    详情对话框 start-->
  <el-dialog title='详情' :visible.sync='dialogVisible' width='1050px' @close='dialogClose' center
             top='10vh'>
    <div class='detail' v-loading='infoLoading'>
      <el-tabs v-model='activeName'>
        <el-tab-pane label='基础信息' name='first'>
          <basic-information :info-data='infoData' :step-data='stepData'
                             :operation-data='operationData' />
        </el-tab-pane>
        <el-tab-pane label='结算费用' name='second'>
          <div class='baseInfo'>
            <settlement-table ref='settlementTable' />
          </div>
        </el-tab-pane>
        <el-tab-pane label='其它结算费用' name='third'>
          <div class='baseInfo'>
            <other-settlement-table ref='otherSettlementTable' />
          </div>
        </el-tab-pane>
        <el-tab-pane label='开票信息'
                     v-if='infoData.status !== 0 && infoData.status !== 1 && infoData.status !== 2'
                     name='fourth'>
          <invoice-information :info-data='infoData' />
        </el-tab-pane>
      </el-tabs>
    </div>
  </el-dialog>
</template>

<script>
  import { formatDateTime } from '@/config/mUtils';
  import SettlementTable
    from '@/views/settle/client/components/shippingCharges/info-components/settlementTable';
  import otherSettlementTable
    from '@/views/settle/client/components/shippingCharges/info-components/otherSettlementTable';
  import invoiceInformation
    from '@/views/settle/client/components/shippingCharges/info-components/invoiceInformation';
  import basicInformation
    from '@/views/settle/client/components/shippingCharges/info-components/basicInformation';
  import steps from '@/components/steps.vue';
  import { AccountDetail } from '@/service/getData';

  export default {
    name: 'info',
    components: {
      steps,
      SettlementTable,
      otherSettlementTable,
      invoiceInformation,
      basicInformation,
    },
    data() {
      return {
        dialogVisible: false, // 弹出框展示
        infoLoading: false, // 详情 loading
        activeName: 'first', // 当前选中
        infoData: {}, // 详情数据
        stepData: [], // 审核信息数据
        operationData: [], // 操作记录数据
        informationTable: [], // 开票信息
        basicId: '', // 对账单 id
        settlement: '', // 结算方式 1：合同 2：预结算
      };
    },
    watch: {
      activeName(val) {
        if (val === 'second') {
          this.$refs.settlementTable.getList(this.basicId);
          // this.getPageListSCFI();
        } else if (val === 'third') {
          // this.getPageListSOCI();
          this.$refs.otherSettlementTable.getList(this.basicId);
        }
      },
    },
    methods: {
      async openDialog(id) {
        this.dialogVisible = true;
        this.infoLoading = true;
        const {
          status,
          data,
          message,
        } = await AccountDetail(id);
        this.infoLoading = false;
        if (status !== 0) return this.$message.warning(message);
        this.basicId = id;
        this.infoData = data;
        this.operationData = data.operationData;
        if (data.auditRecordList) {
          this.stepData = [];
          // 审核信息数据
          data.auditRecordList.forEach(res => {
            const str = this.strFormat(res.status);
            const state = res.status == 3 ? 'failure' : res.status == 2 ? 'success' : '';
            this.stepData.push({
              title: res.auditorName + str,
              time: res.createTime,
              state,
              remark: res.opinion,
            });
          });
        }
      },
      dialogClose() {
        this.dialogVisible = false;
      },
      // 格式化审核信息状态
      strFormat(val) {
        let returnStr = '';
        switch (val) {
          case 0:
            returnStr = ' 重新发起';
            break;
          case 1:
            returnStr = ' 发起';
            break;
          case 2:
            returnStr = ' 同意';
            break;
          case 3:
            returnStr = ' 拒绝';
            break;
          case 4:
            returnStr = ' 取消审核';
            break;
          default:
            returnStr = '';
            break;
        }
        return returnStr;
      },
    },
  };
</script>

<style lang='scss' scoped>
  .detail {
    width: 100%;
    padding: 10px 20px;
    max-height: 80vh;
    overflow: auto;

    ::v-deep {
      .el-table td, .el-table th {
        padding: 0;
      }

      .cell {
        font-size: 10px;
        padding: 0;
      }
    }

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

    .operation {
      display: flex;
      flex-direction: column;

      ::v-deep {
        .el-table .ui-warning-row {
          background-color: #fef0f0 !important;
        }

        .el-table--enable-row-hover .el-table__body tr.ui-warning-row:hover > td {
          background-color: #fef0f0 !important;
        }

        .el-table .ui-warning-row .cell {
          color: red;
        }
      }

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

      &Table {
        width: 100%;
        margin-top: 10px;
        padding: 0 20px;

        &Nav {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-end;

          span {
            color: rgba(51, 136, 255, 1);
            text-decoration: underline;
            margin-right: 10px;

            &:hover {
              cursor: pointer;
            }
          }
        }
      }
    }
  }
</style>
