<template>
  <div class='mainContainer'>
    <!-- 查询 START -->
    <div class='nav'>
      <div class='navContainer' style='width: 240px'>
        <p>对账单编号：</p>
        <el-input v-model='queryForm.settNo' size='mini' style='width:150px'
                  placeholder='请输入对账单编号' />
      </div>
      <div class='navContainer' style='width: 240px'>
        <p>标题：</p>
        <el-input v-model='queryForm.title' size='mini' style='width:150px' placeholder='请输入标题' />
      </div>
      <div class='navContainer' style='width: 240px'>
        <p>委托商：</p>
        <el-input v-model='queryForm.companyName' size='mini' style='width:150px'
                  placeholder='请输入委托商' />
      </div>
      <div class='navContainer' style='width: 420px'>
        <p style='width: 140px'>对账单生成时间：</p>
        <el-date-picker
          v-model='createTime'
          type='datetimerange'
          size='mini'
          :picker-options='pickerOptions'
          range-separator='-'
          start-placeholder='开始日期'
          end-placeholder='结束日期'
          value-format='yyyy-MM-dd HH:mm:ss'
          align='right'>
        </el-date-picker>
      </div>
      <div class='navContainer' style='width: 240px'>
        <p>结算方式：</p>
        <el-select v-model='queryForm.settType' filterable size='mini' style='width:150px'
                   placeholder='请选择发票方式'>
          <el-option v-for='item in typeOption' :key='item.label' :label='item.label'
                     :value='item.value' />
        </el-select>
      </div>
      <div class='navContainer' style='width: 240px'>
        <p>状态：</p>
        <el-select v-model='queryForm.status' filterable size='mini' style='width:150px'
                   placeholder='请选择状态'>
          <el-option v-for='item in stateOption' :key='item.label' :label='item.label'
                     :value='item.value' />
        </el-select>
      </div>
      <div class='navBtn'>
        <el-button size='small' class='searchBtn' @click='btnClick("search")'>查询</el-button>
        <el-button size='small' class='resetBtn' @click='btnClick("reset")'>重置</el-button>
      </div>
    </div>
    <!-- 查询 END -->

    <!-- 表格 START -->
    <div class='content'>
      <div class='tableContainer'>
        <el-table
          v-loading='tableLoading'
          :data='tableData'
          style='width: 100%'
          border
          stripe
          :header-cell-style='headerCellStyle'
          :cell-style='cellStyle'
          :row-key='bindRowKeys'
          :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
        >
          <el-table-column prop='settNo' label='对账单编号' width='160' align='center'
                           show-overflow-tooltip />
          <el-table-column prop='title' label='标题' width='150' align='center'
                           show-overflow-tooltip />
          <el-table-column label='委托商' width='150' align='center' show-overflow-tooltip>
            <template slot-scope='scope'>
              <span v-if='scope.row.childrenType === 0'>{{ scope.row.companyNameNew }}</span>
              <span v-else></span>
              <el-tooltip :content='`原结算单位：${scope.row.companyNameOld}`' placement='bottom'
                          effect='light'>
                <img v-if='scope.row.tip' alt='' :src="require('@/assets/images/warnning.png')" />
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column label='结算方式' align='center' show-overflow-tooltip>
            <template slot-scope='scope'>
              <span>{{ scope.row.settType === 1 ? '合同价' : '预结算价' }}</span>
            </template>
          </el-table-column>
          <el-table-column prop='taxRate' label='税率' align='center' show-overflow-tooltip />
          <el-table-column label='含税费用' align='center' show-overflow-tooltip>
            <template slot-scope='scope'>
              <div v-if='scope.row.childrenType === 100'>
                <span v-if='scope.row.settType === 1'>{{ scope.row.taxPrice }}</span>
                <span v-else>{{ scope.row.taxSettPrice }}</span>
              </div>
              <div v-else>
                <span v-if='scope.row.settType === 1'>{{ scope.row.taxPrice }}</span>
                <span v-else>--</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label='不含税费用' align='center' show-overflow-tooltip>
            <template slot-scope='scope'>
              <div v-if='scope.row.childrenType ===100'>
                <span v-if='scope.row.settType === 1'>{{ scope.row.noTaxPrice }}</span>
                <span v-else>{{ scope.row.noTaxSettPrice }}</span>
              </div>
              <div v-else>
                <span v-if='scope.row.settType === 1'>{{ scope.row.noTaxPrice }}</span>
                <span v-else>--</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label='已开票' align='center' show-overflow-tooltip>
            <template slot-scope='scope'
                      style='display:flex;align-items:center;justify-content:center'>
              <!-- childrenType 100：子数据 0：父数据-->
              <div v-if='scope.row.childrenType === 0'>
                <span v-if='scope.row.settType === 1'>
                  {{
                    scope.row.isBillingType === 0
                      ? '暂未开票' : scope.row.isBillingType === 1
                        ? '已开票' : '开票异常'
                  }}
                </span>
                <span v-else>--</span>
              </div>
              <div v-else>
                <span>
                   {{
                    scope.row.isBillingType === 0
                      ? '暂未开票' : scope.row.isBillingType === 1
                        ? '已开票' : '开票异常'
                  }}
                </span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop='status' label='状态' align='center'>
            <div slot-scope='scope'>{{ getState(scope.row.status) }}</div>
          </el-table-column>
          <el-table-column prop='createTime' label='生成时间' width='140' align='center'
                           show-overflow-tooltip />
          <el-table-column label='操作' width='335' align='center'>
            <!-- childrenType 100：子数据 0：父数据-->
            <template slot-scope='scope'>
              <div v-if='scope.row.childrenType === 100'>
                <div
                  style='display:flex;align-items:center;padding-left: 10px;justify-content: center;'>
                  <el-tooltip placement='bottom' v-if='scope.row.show' effect='light'>
                    <div slot='content'>
                      <span style='color: rgb(16, 16, 16);font-weight: 700;'>提示</span><br />
                      <span>预结算超出合同价，已记录到 <span
                        style='color: rgb(58, 98, 215);text-decoration: underline;cursor: pointer;'
                        @click="$router.push('/settle/exceedContract');">补结算管理</span> 页面中，下次结算可以选择是否抵消当前超出费用！</span>
                    </div>
                    <i class='el-icon-warning'
                       style='color: red;font-size: 18px;margin-right: 5px;' />
                  </el-tooltip>
                  <el-button v-if='scope.row.status === 0 || scope.row.status === -1' size='mini'
                             class='searchBtn' type='primary'
                             @click='changeClick(scope.row.id)'>核对对账单
                  </el-button>
                  <el-button size='mini' class='searchBtn' type='primary'
                             @click='infoClick(scope.row.id)'>详情
                  </el-button>
                  <el-button v-if='scope.row.status === 0 || scope.row.status === -1' size='mini'
                             type='primary'
                             @click='auditClick(scope.row.id)'>提交审核
                  </el-button>
                  <el-button v-if='scope.row.status === 1' size='mini' type='danger'
                             @click='disableClick(scope.row.id)'>取消审核
                  </el-button>
                  <el-button v-if='scope.row.status === 3' size='mini' type='primary'
                             @click='invoiceClick(scope.row.id)'>寄送发票
                  </el-button>
                  <el-button v-if='scope.row.status === 0 || scope.row.status === -1' size='mini'
                             type='info'
                             @click='deleteClick(scope.row.id)'>删除
                  </el-button>
                </div>
              </div>
              <div v-else>
                <div
                  style='display:flex;align-items:center;padding-left: 10px;justify-content: center'
                  v-if='scope.row.settType===1'>
                  <el-tooltip placement='bottom' v-if='scope.row.show' effect='light'>
                    <div slot='content'>
                      <span style='color: rgb(16, 16, 16);font-weight: 700;'>提示</span><br />
                      <span>预结算超出合同价，已记录到
                        <span
                          style='color: rgb(58, 98, 215);
                          text-decoration: underline;
                          cursor: pointer;'
                          @click="$router.push('/settle/exceedContract');">
                          补结算管理
                        </span>
                        页面中，下次结算可以选择是否抵消当前超出费用！
                      </span>
                    </div>
                    <i class='el-icon-warning'
                       style='color: red;font-size: 18px;margin-right: 5px;' />
                  </el-tooltip>
                  <el-button v-if='!scope.row.status' size='mini' class='searchBtn' type='primary'
                             @click='changeClick(scope.row.id)'>核对对账单
                  </el-button>
                  <el-button size='mini' class='searchBtn' type='primary'
                             @click='infoClick(scope.row.id)'>详情
                  </el-button>
                  <el-button v-if='!scope.row.status' size='mini' type='primary'
                             @click='auditClick(scope.row.id)'>提交审核
                  </el-button>
                  <el-button v-if='scope.row.status===1' size='mini' type='danger'
                             @click='disableClick(scope.row.id)'>取消审核
                  </el-button>
                  <el-button v-if='scope.row.status===3' size='mini' type='primary'
                             @click='invoiceClick(scope.row.id)'>寄送发票
                  </el-button>
                  <el-button v-if='!scope.row.status' size='mini' type='info'
                             @click='deleteClick(scope.row.id)'>删除
                  </el-button>
                </div>
                <span v-else>--</span>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class='paginationContainer'>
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
    <!-- 表格 END -->

    <!-- 详情 START -->
    <info ref='info' />
    <!-- 详情 END -->

    <!-- 核对对账单 START -->
    <check-statement ref='checkStatement' @exportClick='exportClick' />
    <!-- 核对对账单 END -->

    <!-- 添加其它费用 START -->
    <el-dialog title='添加其它费用' :visible.sync='addVisible' width='1000px' @close='addClose' center
               :close-on-click-modal='false' top='20vh'>
      <accounts-other-add ref='otherAdds'
                          @closeDialog='addClose'
                          @addOther='getOtherData'
                          :account-id='basicId'
                          :consignor-id='companyId' />
    </el-dialog>
    <!-- 添加其它费用 END -->
  </div>
</template>

<script>
  import { AccountDetail, accountList, getPageListSOCI } from '@/service/getData';
  import Info from '@/views/settle/client/components/shippingCharges/info-components/info';
  import CheckStatement from '@/views/settle/client/components/shippingCharges/checkStatement';
  import AccountsOtherAdd from '@/views/settle/supplier/components/accountsOtherAdd';

  export default {
    name: 'newShippingCharges',
    components: {
      Info,
      CheckStatement,
      AccountsOtherAdd,
    },
    data() {
      return {
        // 表格数据数量
        tableTotal: 0,
        // 查询条件
        queryForm: {
          type: 1, // 委托商托运费用对账单
          settNo: '',
          title: '',
          companyName: '',
          createTime: '',
          createTimeEnd: '',
          settType: '',
          status: '',
          page: 1,
          rows: 10,
        },
        defaultQueryForm: {},
        // 时间
        createTime: ['', ''],
        // 结算方式下拉
        typeOption: [
          {
            label: '合同价',
            value: '1',
          },
          {
            label: '预结算价',
            value: '2',
          },
        ],
        // 状态下拉
        stateOption: [
          {
            value: '',
            label: '全部',
          },
          {
            value: 0,
            label: '待生效',
          },
          {
            value: 1,
            label: '生效中',
          },
          {
            value: 2,
            label: '已失效',
          },
        ],
        // 表格 data
        tableData: [],
        // 表格 loading
        tableLoading: false,
        // 表头样式
        headerCellStyle: {
          color: '#3B3B3B',
          'font-size': '13px',
          height: '48px',
          background: '#E8E8E8',
        },
        // 表格 cell 样式
        cellStyle: {
          color: '#7F7F7F',
          'font-size': '13px',
          height: '52px',
        },
        // 快捷时间选择
        pickerOptions: {
          shortcuts: [{
            text: '最近一周',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end]);
            },
          }, {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end]);
            },
          }, {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit('pick', [start, end]);
            },
          }],
        },
        // 新增其它费用弹出框
        addVisible: false,
        // 行数据 id
        basicId: 0,
        // 委托商/供应商 id
        companyId: '',
      };
    },
    mounted() {
      this.defaultQueryForm = JSON.parse(JSON.stringify(this.queryForm));
      this.accountList();
    },
    methods: {
      // 查询按钮
      btnClick(val) {
        switch (val) {
          case 'search':
            this.queryForm.page = 1;
            this.accountList();
            break;
          case 'reset':
            this.queryForm = JSON.parse(JSON.stringify(this.defaultQueryForm));
            this.accountList();
            break;
        }
      },
      // 重置按钮
      resetBtn() {
        this.page = 1;
        this.accountList();
      },
      // 列表接口
      async accountList() {
        console.log(this.createTime);
        this.queryForm.createTime = this.createTime ? this.createTime[0] : '';
        this.queryForm.createTimeEnd = this.createTime ? this.createTime[1] : '';
        this.tableLoading = true;
        const res = await accountList(this.queryForm);
        this.tableLoading = false;
        if (res.status !== 0) return this.$message.error(res.methods);
        this.tableTotal = res.data.total;
        this.tableData = res.data.records;
        console.log(this.tableData, '表单数据');
      },
      // 表格 key 绑定 id
      bindRowKeys(row) {
        return row.id;
      },
      // 状态 format
      getState(state) {
        switch (state) {
          case 0:
            return '待提交审核';
          case 1:
            return '审核对账单中';
          case 2:
            return '系统开票中';
          case 3:
            return '填写快递单号';
          case 4:
            return '已收款';
          case -1:
            return '审核未通过';
          case -2:
            return '系统开票失败';
          case -10:
            return '已取消';
        }
      },
      // 核对对账单
      async changeClick(id) {
        this.basicId = id;
        await this.$refs.checkStatement.openDialog(id);
      },
      // 详情
      async infoClick(id) {
        this.basicId = id;
        await this.$refs.info.openDialog(id);
      },
      async auditClick() {
      },
      // 表格 分页 每页条数改变
      tableSizeChange(size) {
        this.queryForm.rows = size;
        this.accountList();
      },
      // 表格 分页 翻页
      tableCurrentChange(size) {
        this.queryForm.page = size;
        this.accountList();
      },
      async getOtherData() {
        this.addVisible = false;
        await this.$refs.checkStatement.getOtherData();
      },
      // 打开新增其他费用弹出框
      exportClick(companyId) {
        this.companyId = companyId;
        this.addVisible = true;
        // 调用子组件 分页查询
        this.$nextTick(() => {
          this.$refs.otherAdds._othercostGetAllByCompanyId();
        });
      },
      // 关闭新增其他费用弹出框
      addClose() {
        this.addVisible = false;
      },
    },
  };
</script>

<style lang='scss' scoped>

  .mainContainer {
    width: 100%;
    padding: 20px 15px 0 25px;
    background-color: #fff;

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

    .nav {
      width: 100%;
      display: flex;
      align-items: center;
      flex-wrap: wrap;

      .navContainer p {
        display: inline-block;
        width: 90px;
        text-align: right;
      }

      &Container {
        width: 200px;
        display: flex;
        align-items: center;
        margin-right: 5px;
        margin-bottom: 5px;

        p {
          font-size: 14px;
          color: rgba(16, 16, 16, 100);
        }
      }

      &Btn {
        display: flex;
        align-items: center;
        margin-bottom: 5px;
      }

      ::v-deep {
        label.el-form-item__label {
          font-weight: 500;
          color: #101010;
        }
      }
    }

    .content {
      display: flex;
      flex-direction: column;
      align-items: center;

      .tableContainer {
        margin-top: 15px;
        margin-bottom: 25px;
        width: 100%;

        ::v-deep {
          .el-table__expand-icon:after {
            content: '';
          }

          .el-table__expand-icon > i {
            /*display: none;*/
          }

          .el-table__expand-column {
            border-right: none;
          }

          body .el-table th.gutter {
            display: table-cell !important;
          }

          .el-badge__content {
            top: 4px !important;
            right: 1px !important;
          }

          .el-badge__content {
            background-color: #F56C6C !important;
          }

          .el-table .cell {
            padding: 0;
          }

          .el-table th {
            padding: 0;
          }

          .el-table td {
            padding: 0;
          }
        }
      }

      .paginationContainer {
        margin-right: auto;
        display: flex;
        align-items: center;
        margin-bottom: 20px;

        span {
          font-size: 13px;
        }
      }
    }

    .carContainer {
      width: 100%;
      padding: 15px 40px 10px 20px;
      max-height: 75vh;
      overflow: auto;

      &Title {
        display: flex;
        flex-direction: column;

        span {
          color: #101010;
          font-weight: 700;
          margin-bottom: 5px;
        }

        &Content {
          width: 100%;
          padding-left: 15px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          margin-bottom: 10px;

          &Item {
            height: 25px;
            padding: 0 5px;
            background-color: #a4adb3;
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-right: 10px;
            margin-bottom: 5px;

            i {
              color: #000;
              font-size: 17px;
              cursor: pointer;
            }

            p {
              cursor: pointer;
            }
          }
        }
      }

      .btnContainer {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 30px 0 10px 0;

        button {
          margin: 0 15px;
        }
      }
    }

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

    .reasonContainer {
      width: 100%;
      padding: 20px 30px;

      ::v-deep {
        .el-textarea__inner {
          min-height: 100px !important;
        }
      }

      .reasonBtn {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }
    }

    .addCost {
      display: flex;
      flex-direction: column;
      padding: 10px 40px 10px 10px;
      max-height: 75vh;
      overflow: auto;

      &Nav {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
      }

      &Table {
        margin-top: 30px;
        margin-bottom: 25px;
        width: 100%;

        ::v-deep {
          .el-table__expand-icon:after {
            content: '';
          }

          .el-table__expand-icon > i {
            display: none;
          }

          .el-table__expand-column {
            border-right: none;
          }

          body .el-table th.gutter {
            display: table-cell !important;
          }

          .el-table__header .el-table-column--selection .cell .el-checkbox:after {
            color: rgb(127, 127, 127);
            content: "全选";
            font-size: 12px;
            font-weight: 700;
            //margin-left: 2px;
          }

          .el-table__header .el-table-column--selection .cell .el-checkbox {
            margin-left: 8px;
          }

          .el-checkbox {
            margin-left: 16px;
          }

          .el-table .cell {
            padding: 0;
          }

          .el-table th {
            padding: 0;
          }

          .el-table td {
            padding: 0;
          }
        }
      }

      .paginationContainer {
        margin-right: auto;
        display: flex;
        align-items: center;
        margin-bottom: 20px;

        span {
          font-size: 13px;
        }
      }
    }

    .depart {
      width: 100%;
      padding: 10px 20px;
      max-height: 75vh;
      overflow: auto;

      &Table {
        margin-bottom: 25px;
        width: 100%;

        .tableAddBtnContainer {
          border: 1px solid #EBEEF5;;
          border-top-style: none;
          width: 100%;
          height: 35px;
          display: flex;
          align-items: center;
          padding-left: 15px;

          .AddContainer {
            display: flex;
            align-items: center;

            &:hover {
              cursor: pointer;
            }
          }

          img {
            object-fit: cover;
            margin-right: 5px;
          }

          p {
            font-size: 13px;
            color: #F59A23;
            font-family: 'Arial Normal', 'Arial', sans-serif;
          }
        }

        ::v-deep {
          .el-table .cell {
            padding: 0;
          }

          .el-table th {
            padding: 0;
          }

          .el-table td {
            padding: 0;
          }
        }
      }

      .specialItem {
        ::v-deep {
          .el-form-item__content {
            margin-left: 0 !important;
          }
        }
      }

      ::v-deep {
        .el-form-item__label {
          font-weight: 700;
        }

        .el-form-item {
          margin-bottom: 13px;
        }

        .el-form-item__label {
          padding: 0;
        }

        .el-form-item__content {
          position: relative;
        }
      }

      .btnContainer {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 30px 0 10px 0;

        button {
          margin: 0 15px;
        }
      }
    }

    ::v-deep {
      .el-table th > .cell {
        font-weight: 700 !important;
      }
    }
  }

  ::v-deep {
    .el-dialog__header {
      padding: 9px 20px 9px;
      background: #335483;
    }

    .el-dialog__title {
      line-height: 24px;
      font-size: 14px;
      color: #FFFFFF;
    }

    .el-dialog__headerbtn {
      top: 9px;
    }

    .el-dialog__headerbtn .el-dialog__close {
      color: #fff;
      font-size: 25px;
    }

    .el-dialog__body {
      padding: 0;
    }
  }

  .spanStyle {
    color: rgb(51, 136, 255);
    cursor: pointer;
    margin-left: 10px;
  }

  .iconError {
    font-size: 20px;

    i:hover {
      color: #00e1ff;
    }
  }

  .el-date-editor.el-input__inner {
    width: 220px;
  }
</style>
