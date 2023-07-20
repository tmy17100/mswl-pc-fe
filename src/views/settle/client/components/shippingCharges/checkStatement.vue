<template>
  <el-dialog :title='dialogTitle' :visible.sync='dialogVisible' width='1200px' center
             @close='dialogClose' :close-on-click-modal='false'>
    <div class='detail' v-loading='dialogLoading'>
      <div class='baseInfo'>
        <div class='baseInfoTitle'>
          <div class='line' />
          <span>基础信息</span>
        </div>
        <div class='baseInfoContent'>
          <div class='baseInfoContentItem'>
            <span class='span1'>委托商：</span>
            <span>{{ companyData.companyNameNew }}</span>
          </div>
          <div class='baseInfoContentItem'>
            <span class='span1'>标题：</span>
            <span>{{ companyData.title }}</span>
          </div>
          <div class='baseInfoContentItem specialItem'>
            <div class='specialOne'>
              <span class='span1'>合计含税费用：</span>
              <span>
                  {{ (((companyData.settType === 1 ? companyData.taxPrice : companyData.taxSettPrice) || 0) + sumCost(selectedData, 'costAmount')).toFixed(2)
                }}元
                </span>
            </div>
            <div>
              <span class='span1'>合计不含税费用：</span>
              <span>
                  {{ (((companyData.settType === 1 ? companyData.noTaxPrice : companyData.noTaxSettPrice) || 0) + sumCost(selectedData, 'excludingTaxAmount')).toFixed(2)
                }}元
                </span>
            </div>
          </div>
          <el-tabs v-model='activeName'>
            <el-tab-pane label='托运费用核对' name='first'>
              <div class='baseInfoContentItem'>
                <span class='span1'>结算方式：</span>
                <span>{{ companyData.settType === 1 ? '合同价' : '预结算价' }}</span>
              </div>
              <div class='baseInfoContentItem specialItem'>
                <div class='specialOne'>
                  <span class='span1'>托运费合计含税费用：</span>
                  <span>{{ companyData.settlementPrice }}元</span>
                </div>
                <div>
                  <span class='span1'>托运费合计不含税费用：</span>
                  <span>{{ shippingFeeCalculation }}元</span>
                </div>
              </div>
              <div class='baseInfoContentItem' style='display: flex'>
                <span class='span1'>上传时间：</span>
                <span>{{ companyData.time }}</span>
                <span class='spanStyle' @click='download'>下载</span>
                <span class='spanStyle'>
                    <el-upload
                      ref='upload'
                      class='upload-demo'
                      :disabled='uploadDis'
                      :action='uploadUrl'
                      :auto-upload='true'
                      :show-file-list='false'
                      :data='uploadData'
                      :http-request='uploadHttp'
                      :on-success='planOnSuccess'
                      :before-upload='beforeUpload'>重新上传
                    </el-upload>
                  </span>
              </div>
            </el-tab-pane>
            <el-tab-pane label='其它费用核对' name='second'>
              <div class='baseInfoContentItem specialItem'>
                <div class='specialOne'>
                  <span class='span1'>其它费合计含税费用：</span>
                  <span>
                      {{ (companyData.otherPrice + sumCost(selectedData, 'costAmount')).toFixed(2)
                    }}元
                    </span>
                </div>
                <div>
                  <span class='span1'>其它费合计不含税费用：</span>
                  <span>
                      {{ (otherFeeCalculation + sumCost(selectedData, 'excludingTaxAmount')).toFixed(2)
                    }}元
                    </span>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
        <div class='operation'>
          <div class='operationTitle'>
            <div class='line' />
            <span>{{ activeName === 'first' ? '异常数据' : '已选择其它费用' }}</span>
          </div>
          <div class='operationTable' v-if="activeName === 'first'">
            <el-table
              :data='abnormalData'
              v-loading='abnormalLoading'
              :row-class-name='tableRowClassName'
              border
              script
            >
              <el-table-column label='序号' align='center' type='index' />
              <el-table-column prop='waybillNo' label='运单编号' align='center'
                               show-overflow-tooltip />
              <el-table-column prop='frameNumber' label='车架号' align='center'
                               show-overflow-tooltip />
              <el-table-column prop='taxRate' label='税率(%)' align='center' />
              <el-table-column prop='taxPrice' label='含税单价' align='center' />
              <el-table-column prop='neTaxPrice' label='不含税单价' align='center' />
              <el-table-column prop='type' label='异常类型' align='center'>
                <template slot-scope='scope'>
                  {{ scope.row.type === 1 ? '数据未找到' : scope.row.type === 2 ? '未导入数据' : '价格异常' }}
                </template>
              </el-table-column>
              <el-table-column label='运输方式' align='center'
                               show-overflow-tooltip>
                <template slot-scope='scope'>
                  {{ scope.row.transportationTerms === 1 ? '公路' : '水路' }}
                </template>
              </el-table-column>
              <el-table-column prop='remark' label='说明' align='center' show-overflow-tooltip />
              <el-table-column label='操作' align='center' width='170'>
                <template slot-scope='scope'>
                  <div v-if='scope.row.type !== 1'
                       style='display:flex;align-items:center;justify-content: center;padding: 5px;'>
                    <el-button size='mini' type='primary'
                               @click='changePriceClick(scope.$index, scope.row)'>修改金额
                    </el-button>
                    <el-button size='mini' type='danger'
                               @click='removeClick(scope.$index, scope.row, 0)'>
                      删除
                    </el-button>
                  </div>
                  <div v-else>--</div>
                </template>
              </el-table-column>
            </el-table>
          </div>
          <div class='operationTable' v-else>
            <div class='operationTableNav'>
              <span @click='exportClick'>添加</span>
            </div>
            <el-table
              :data='selectedData'
              v-loading='selectedLoading'
              :row-class-name='tableRowClassName'
              border
              script
            >
              <el-table-column label='序号' align='center' type='index' />
              <el-table-column prop='costNum' label='费用编号' align='center' />
              <el-table-column prop='costTypeName' label='费用类型' align='center' />
              <el-table-column prop='costInstruction' label='费用说明' align='center' />
              <el-table-column prop='costTime' label='费用时间' align='center'>
                <template slot-scope='scope'>{{ scope.row.costTime |formatTime }}</template>
              </el-table-column>
              <el-table-column prop='taxRate' label='税率(%)' align='center' />
              <el-table-column prop='costAmount' label='含税价' align='center' />
              <el-table-column prop='excludingTaxAmount' label='不含税价' align='center' />
              <el-table-column prop='remark' label='说明' align='center' />
              <el-table-column label='操作' align='center' width='50px'>
                <div slot-scope='scope'
                     style='display:flex;align-items:center;justify-content:center'
                     v-if='selectedData.length&&selectedData.length>0'>
                  <img alt='' :src="require('@/assets/images/u725.png')"
                       :style="'width:22px;height:22px;cursor: pointer;'"
                       @click='removeClick(scope.$index, scope.row, 1)' />
                </div>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script>
  import {
    AccountDetail,
    accountDetail,
    delOther,
    getPageListSOCI,
    updateAndDeleteAmount,
  } from '@/service/getData';
  import { formatTime } from '@/config/mUtils';

  export default {
    name: 'checkStatement',
    data() {
      return {
        dialogTitle: '核对对账单',
        dialogVisible: false,
        dialogLoading: false,
        basicId: 0,
        companyData: {},
        activeName: 'first', // 当前 tab 选中
        abnormalData: [], // 异常数据
        abnormalLoading: false, // 异常数据 loading
        selectedData: [], // 已选择数据
        selectedLoading: false, // 已选择数据 loading
        uploadDis: false, // 批量导入状态
        uploadUrl: '', // 导入地址
        uploadData: {
          mFile: '', // 导入文件
        },
        queryForm: {
          id: '',
          page: 1,
          rows: 10,
        },
      };
    },
    computed: {
      /**
       *计算合计
       * @param tableData 表格数据
       * @param field 字段名
       * @returns {function(*, *): number}
       */
      sumCost(tableData, field) {
        return function(tableData, field) {
          let sum = 0;
          tableData ? tableData.forEach((item) => {
            sum += parseFloat(item[field]);
          }) : 0;
          return sum;
        };
      },
      shippingFeeCalculation() {
        return this.companyData.settlementPrice ? (this.companyData.settlementPrice - (this.companyData.settlementPrice * this.companyData.taxRate / 100)).toFixed(2) : 0;
      },
      otherFeeCalculation() {
        return this.companyData.otherPrice ? (this.companyData.otherPrice - (this.companyData.otherPrice * this.companyData.taxRate / 100)).toFixed(2) : 0;
      },
    },
    filters: {
      formatTime(val) {
        if (val) {
          return formatTime(val, 'yyyy-mm-dd hh:ii:ss');
        } else {
          return '';
        }
      },
    },
    methods: {
      // 打开弹出框
      async openDialog(id) {
        this.queryForm.id = id;
        this.dialogVisible = true;
        this.dialogLoading = true;
        const {
          status,
          data,
          message,
        } = await AccountDetail(id);
        this.dialogLoading = false;
        if (status !== 0) return this.$message.warning(message);
        this.companyData = data;
        await this.getOtherData();
      },
      // 关闭弹出框
      dialogClose() {
        this.dialogVisible = false;
        this.abnormalData = [];
        this.selectedData = [];
        this.activeName = 'first';
        this.$emit('accountList');
      },
      // 获取已选择数据
      async getOtherData() {
        const {
          status,
          message,
          data,
        } = await getPageListSOCI(this.queryForm);
        if (status !== 0) return this.$message.warning(message);
        this.selectedData = data ? data.records : [];
      },
      // 修改金额
      changePriceClick(index, val) {
        const numReg = new RegExp(/^\d+(\.\d+)?$/);
        this.$prompt('请输入修改金额', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputErrorMessage: '请输入修改金额',
          inputValidator: (value) => {
            if (!value) return '请输入修改金额';
            if (!numReg.test(value)) return '请输入修改金额（仅非负数字）';
          },
          beforeClose: async (action, instance, done) => {
            if (action === 'cancel') {
              done();
              return;
            }
            val.taxPrice = instance.inputValue;
            let obj = {
              ...val,
              flag: 1,
              operateType: 'update',
            };
            const {
              status,
              message,
            } = await updateAndDeleteAmount(obj);
            if (status !== 0) return this.$message.warning(message);
            this.$message.success(message);
            const { data } = await accountDetail(this.basicId);
            this.companyData = data;
            done();
          },
        });
      },
      // 删除金额
      removeClick(index, val, type) {
        this.$confirm('确定要删除当前数据吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(async () => {
            if (type) {
              const {
                status,
                message,
              } = await delOther({
                accountId: this.basicId,
                otherCostId: val.id,
              });
              if (status !== 0) return this.$message.warning(message);
              this.$message.success(message);
              await this.getOtherData();
            } else {
              const obj = {
                ...val,
                flag: 1,
                operateType: 'delete',
              };
              const res = await updateAndDeleteAmount(obj);
              if (res.status !== 0) return this.$message.error(res.message);
              this.$message.success(res.message);
              this.abnormalData.splice(index, 1);
              const { data } = await accountDetail(this.basicId);
              this.companyData = data;
            }
          })
          .catch(() => {
          });
      },
      // 添加
      exportClick() {
        this.$emit('exportClick', this.companyData.companyId);
      },
      // 行 class 名
      tableRowClassName({ row }) {
        if (row.price1 !== row.price2) {
          return 'ui-warning-row';
        }
        return '';
      },
      //模板下载
      download() {
        window.location.href = '/file/委托商托运费核对.xlsx';
      },
      beforeUpload(file) {
        this.abnormalLoading = true;
        this.uploadDis = true;
        if (file.name.split('.')[file.name.split('.').length - 1] == 'xls' || file.name.split('.')[file.name.split('.').length - 1] == 'xlsx') {
          this.uploadData.mFile = file.name;
        } else {
          this.uploadDis = false;
          this.abnormalLoading = false;
          this.$message.error('请选择excel文件导入！！！');
          return false;
        }
      },
      uploadHttp(content) {
        let formData = new FormData();
        formData.append('file', content.file, content.file.name);
        console.log(content);
        console.log(formData);
        let that = this;
        this.$axios({
          method: 'post',
          url: content.action + '&id=' + that.basicId,
          timeout: 600 * 1000,
          data: formData,
          headers: { 'content-type': 'multipart/form-data' },
        })
          .then(res => {
            this.uploadDis = false;
            this.abnormalLoading = false;
            console.log(res.data);
            if (res.data.status !== 0) return that.$message.error(res.data.message);
            that.$message.success(res.data.message);
            this.abnormalData = res.data.data;
            // that._transportPlanCvPageList()
          })
          .catch(error => {
            if (error.response) {
              that.$message.error('配时文件上传失败(' + error.response.status + ')，' + error.response.data);
              console.log('配时文件上传失败(' + error.response.status + ')，' + error.response.data);
            } else if (error.request) {
              that.$message.error('配时文件上传失败，服务器端无响应');
              console.log('配时文件上传失败，服务器端无响应');
            } else {
              that.$message.error('配时文件上传失败，请求封装失败');
              console.log('配时文件上传失败，请求封装失败');
            }
            this.uploadDis = false;
            this.abnormalLoading = false;
          });
      },
      /**
       * 核对对账单 导入 成功函数
       * @param res 上传成功回调
       */
      planOnSuccess(res) {
        this.uploadDis = false;
        this.abnormalLoading = false;
        if (res.status !== 0) return this.$message.error(res.message);
        this.$message.success(res.message);
        // this._transportPlanCvPageList()
        // this.TableDatas = res.data;
        this.$forceUpdate();
      },
    },
  };
</script>

<style lang='scss' scoped>
  .detail {
    width: 100%;
    padding: 10px 0 20px 20px;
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

  .line {
    width: 12px;
    height: 32px;
    background-color: rgba(51, 84, 131, 100);
    margin-right: 10px;
  }

  .line + span {
    font-size: 16px;
    color: rgba(51, 84, 131, 100);
    font-weight: 600;
  }
</style>
