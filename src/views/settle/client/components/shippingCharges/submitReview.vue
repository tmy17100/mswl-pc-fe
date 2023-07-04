<template>
  <el-dialog title='提交审核' :visible.sync='dialogVisible' width='1050px' @close='dialogClose' center
             :close-on-click-modal='false'>
    <div class='depart'>
      <el-form :model='auditData' label-width='120px' :rules='rules' ref='ruleForm'
               size='medium'>

        <div-border label='开票选择' divStyle='margin-top: 10px;padding-top:15px;'>
          <el-row>
            <el-col :span='12'>
              <el-form-item label='购买方名称：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.purchaserName }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='销售方名称：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.sellerName }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='购买纳税人识别号：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.purchaserDentificaNumber }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='销售纳税人识别号：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.sellerDentificaNumber }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='购买方地址：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.purchaserAddress }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='销售方地址：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.sellerAddress }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='购买方电话：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.purchaserTel }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='销售方电话：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.sellerTel }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='购买方开户行：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.purchaserBankDeposit }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='销售方开户行：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.sellerBankDeposit }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='购买方银行账号：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.purchaserBankAccount }}
              </el-form-item>
            </el-col>
            <el-col :span='12'>
              <el-form-item label='销售方银行账号：' label-width='150px' style='margin-bottom: 0'>
                {{ auditData.sellerBankAccount }}
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label='是否开具销售清单：' label-width='150px' prop='type'>
            <el-radio v-model='isSalesList' :label='0'>否</el-radio>
            <el-radio v-model='isSalesList' :label='1'>是</el-radio>
          </el-form-item>

          <div>
            <el-row type='flex' justify='space-between' align='middle'
                    style='margin-bottom: 10px;'>
              <el-col :span='12'>
                <el-button type='primary' @click='addInvoice'>添加</el-button>
              </el-col>
              <el-col :span='12'>
                <div style='float: right'>
                  结算数量：{{ auditData.settlementNum }}
                  剩余未结算数量：{{ settlementQuantityCalculation }}
                  其他数量：{{ auditData.otherNum }}
                  剩余其他未结算数量：{{ otherNumCalculation }}
                </div>
              </el-col>
            </el-row>
            <div class='tableContainer'>
              <el-table
                :data='invoiceTableData'
                style='width: 100%;margin-bottom: 10px;'
                border
                stripe
                :header-cell-style='headerCellStyle'
                :cell-style='cellStyle'
              >
                <el-table-column label='序号' align='center' type='index' />
                <el-table-column width='160px' label='服务名称' prop='serviceName' align='center'
                                 show-overflow-tooltip />
                <el-table-column width='200px' label='规格型号' prop='specificaModel' align='center'
                                 show-overflow-tooltip />
                <el-table-column label='结算数量' prop='settlementNum' align='center'
                                 show-overflow-tooltip />
                <el-table-column width='120p' x label='其它结算数量' prop='otherNum' align='center'
                                 show-overflow-tooltip />
                <el-table-column width='150px' label='不含税金额' prop='price' align='center'
                                 show-overflow-tooltip />
                <el-table-column label='税率(%)' prop='taxRate' align='center'
                                 show-overflow-tooltip />
                <el-table-column label='含税金额' prop='taxPrice' align='center'
                                 show-overflow-tooltip />
                <el-table-column width='200px' label='是否抵扣开票' align='center'
                                 show-overflow-tooltip>
                  <template slot-scope='scope'>
                    {{ scope.row.isDeduct ? '是' : '否' }}
                  </template>
                </el-table-column>
                <el-table-column width='200px' label='是否抵扣超出合同价对账单' align='center'
                                 show-overflow-tooltip>
                  <template slot-scope='scope'>
                    {{ scope.row.isDeductionPrice ? '是' : '否' }}
                  </template>
                </el-table-column>
                <el-table-column width='200px' label='是否暂缓开票' prop='se' align='center'
                                 show-overflow-tooltip>
                  <template slot-scope='scope'>
                    {{ scope.row.isSuspendBilling ? '是' : '否' }}
                  </template>
                </el-table-column>
                <el-table-column width='200px' label='操作' align='center' fixed='right'>
                  <template slot-scope='scope'>
                    <el-button type='warning' size='small'
                               @click='editTableClick(scope.row.id)'>编辑
                    </el-button>
                    <el-button type='danger' size='small'
                               @click='deleteTableClick(scope.row.id)'>
                      删除
                    </el-button>

                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </div-border>
        <div class='btnContainer'>
          <el-button size='medium' class='searchBtn' @click='auditConfirmClick'
                     :disabled='!(settlementQuantityCalculation === 0 && otherNumCalculation === 0)'>
            确定
          </el-button>
          <el-button size='medium' class='resetBtn' @click='dialogClose'>关闭</el-button>
        </div>
      </el-form>
    </div>
  </el-dialog>
</template>

<script>
  import divBorder from '@/components/divBorder.vue';

  export default {
    name: 'submitReview',
    components: { divBorder },
    data() {
      return {
        dialogVisible: false,
        auditData: {}, // 弹出框数据
        rules: {
          isSalesList: [
            {
              required: true,
              message: '请选择是否开具销售清单',
              trigger: 'change',
            },
          ],
        }, // 校验规则
        isSalesList: '0', // 是否开具销售清单 0：否 1：是
      };
    },
    methods: {
      // 关闭弹出框
      dialogClose() {
        this.dialogVisible = false;
        this.$refs.ruleForm.resetFields();
      },
      addInvoice() {
        this.addInvoiceVisible = true;
        this.$nextTick(() => {
          this.$refs.addInvoice.invoiceData.basicId = this.basicId;
          this.$refs.addInvoice.settlementNum = this.settlementNum;
          this.$refs.addInvoice.otherNum = this.otherNum;
          this.$refs.addInvoice.addOrEdit = 'add';
          this.$refs.addInvoice.getServiceName();
          // this.$refs.addInvoice.settlementNum = this.settlementQuantityCalculation()
        });
      },
    },
  };
</script>

<style scoped>

</style>
