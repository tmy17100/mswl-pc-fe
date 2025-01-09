<template>
  <div class='stockpile' v-loading='importLoading'>
    <div class='nav'>
      <el-form :model='form' label-width='120px' :inline='true' class='demo-form-inline flex1'>
        <el-form-item label='供应商：'>
          <el-input v-model='form.supplierName' size='mini' placeholder='请输入供应商名称'></el-input>
        </el-form-item>
        <el-form-item label='批次号：'>
          <el-input v-model='form.batchNumber' size='mini' placeholder='请输入批次号'></el-input>
        </el-form-item>
        <el-form-item label='运单编号：'>
          <el-input v-model='form.waybillNo' size='mini' placeholder='请输入运单编号'></el-input>
        </el-form-item>
        <el-form-item label='台账月：'>
          <el-input v-model='form.standingBookMonth' size='mini' placeholder='请输入台账月'></el-input>
        </el-form-item>
        <el-form-item label='品牌：'>
          <el-input v-model='form.brandName' size='mini' placeholder='请输入品牌名称'></el-input>
        </el-form-item>
        <el-form-item label='船舶名称：'>
          <el-input v-model='form.personnelName' size='mini' placeholder='请输入船舶名称'></el-input>
        </el-form-item>
        <el-form-item label='航次：'>
          <el-input v-model='form.voyageNumber' size='mini' placeholder='请输入航次'></el-input>
        </el-form-item>
        <el-form-item label='作业港口：'>
          <el-input v-model='form.portName' size='mini' placeholder='请输入作业港口'></el-input>
        </el-form-item>
        <el-form-item label='计划日期:'>
          <el-date-picker v-model='form.planStartDate' size='mini' style='width:150px'
                          value-format='yyyy-MM-dd' @change='dateChange' type='date'
                          placeholder='开始日期' />
          <span style='display:inline-block;width:15px;text-align:center;font-size:18px'>-</span>
          <el-date-picker v-model='form.planEndDate' size='mini' style='width:150px'
                          value-format='yyyy-MM-dd' @change='dateChange' type='date'
                          placeholder='结束日期' />
        </el-form-item>
        <el-form-item label='是否生成对账单:'>
          <el-select v-model='form.isReconciliation' filterable size='mini'
                     placeholder='请选择是否生成对账单'>
            <el-option label='全部' value=''></el-option>
            <el-option label='是' value='1'></el-option>
            <el-option label='否' value='0'></el-option>
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button size='small' class='searchBtn' @click='searchBtn'>查询</el-button>
          <el-button size='small' class='resetBtn' @click='resetBtn'>重置</el-button>
          <el-button size='small' type='primary' @click='addBtn'>生成对账单</el-button>
          <el-button size='small' type='primary' @click='addResetBtn'>刷新结算</el-button>
<!--          <el-button size='small' type='primary' @click='ledgerRevise'>修改台账月-->
<!--          </el-button>-->
        </el-form-item>

      </el-form>
    </div>
    <el-row>
      <el-col :span='24' style='text-align: end;font-size: 14px!important;' class='exportButton'>
        <span @click='download' class='pointer'>模板下载</span>
        <span style='cursor: pointer;display: inline-block;'>
        <import-statement @getList='init' @changeImportLoading='changeImportLoading' :type='12' />
        </span>
        <span @click='exportData'>导出数据</span>
      </el-col>
    </el-row>
    <div class='content'>
      <div class='tableContainer'>
        <el-table
          v-loading='tableLoad'
          :data='TableDatas'
          style='width: 100%'
          border
          tooltip-effect='dark'
          ref='multipleTable'
          @select='handleCurrentChange'
          @select-all='handleCurrentChange'
          :header-cell-style="{color:'#3B3B3B','font-size':'13px','height':'48px',background:'#E8E8E8'}"
        >
          <el-table-column type='selection' align='center' width='50px' :reserve-selection='true'
                           :selectable='(row)=>{return row.isReconciliation !== 1}' />
          <el-table-column prop='supplierName' label='供应商' align='center' min-width='150'
                           show-overflow-tooltip />
          <el-table-column prop='portName' label='作业港口' align='center'
                           show-overflow-tooltip />
          <el-table-column prop='batchNumber' label='批次号' align='center' width='110px'
                           show-overflow-tooltip />
          <el-table-column prop='waybillNo' label='运单编号' align='center' width='110px'
                           show-overflow-tooltip />
          <el-table-column prop='personnelName' label='船名' align='center' width='110px'
                           show-overflow-tooltip />
          <el-table-column prop='voyageNumber' label='航次' align='center' width='110px'
                           show-overflow-tooltip />
          <el-table-column prop='standingBookMonth' label='台账月' align='center'
                           show-overflow-tooltip />
          <el-table-column prop='brandName' label='品牌' align='center'
                           show-overflow-tooltip />
          <el-table-column prop='modelName' label='型号' align='center' />
          <el-table-column label='作业时间' align='center' width='110px' show-overflow-tooltip>
            <template slot-scope='scope'>
              {{ scope.row.taskDate |formatTime }}
            </template>
          </el-table-column>
          <el-table-column prop='carNumber' label='数量' align='center' />
          <el-table-column prop='taxRate' label='税率(%)' align='center' />
          <el-table-column prop='taxContractPrice' label='含税合同价' align='center'
                           show-overflow-tooltip />
          <el-table-column prop='taxPreparePrice' label='含税预结算价' align='center'
                           show-overflow-tooltip />
          <el-table-column prop='isReconciliation' label='生成对账单' align='center'
                           show-overflow-tooltip>
            <template slot-scope='scope'>
              {{ scope.row.isReconciliation ? '是' : '否' }}
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class='paginationContainer'>
        <el-pagination
          background
          :page-sizes='[50, 100, 500, 1000,5000]'
          layout='total, sizes, prev, pager, next, jumper'
          :total='total'
          @size-change='contractSizeChange'
          @current-change='contractCurrentChange'
          :current-page.sync='form.page'
          :page-size='form.rows'
        />
      </div>
    </div>
    <!-- 对账单 -->
    <el-dialog
      :title="importShow ? '导入生成对账单' : '生成对账单'"
      :visible.sync='addFlag'
      width='950px'
      center
      @close='dialogClose'>
      <refute-resources-car-account
        :check-table-data='JSON.parse(JSON.stringify(checkTableData))'
        :import-show='importShow'
        :settlement='settlement'
        @selectionTable='selectChange'
        ref='refuteResourcesCarAccount'>
        <template slot='label'>基础信息</template>
        <template slot='label2'>运单费用</template>
        <template slot='label3'>其他费用</template>
      </refute-resources-car-account>

    </el-dialog>
    <el-dialog title='添加其他费用' :visible.sync='otherAddFlag' append-to-body width='750px'>
      <otherAdd @otherDataCelect='otherData' ref='otherAdds'
                :otherDateProps='JSON.parse(JSON.stringify(otherTableData))'></otherAdd>
    </el-dialog>
    <!-- 修改台账月 -->
    <el-dialog title='修改台账月' :visible.sync='ledgerVisible' width='1050px' center
               @close='ledgerClose'>
      <div class='ledger'>
        <div class='leader-input'>
          <span>请输入台账月：</span>
          <el-input style='display:inline-block' size='small' type='text' v-model='ledger' />
          <div style='display:inline-block;width:calc(100% - 300px);text-align:right'>
            <el-button size='small' class='searchBtn' @click='ledgerChange'>确 定</el-button>
            <el-button size='small' class='resetBtn' @click='ledgerClose'>取 消</el-button>
          </div>
        </div>
        <el-table
          v-loading='ledgerLoad'
          :data='ledgerData'
          style='width: 100%'
          border
          :header-cell-style="{background:'#E8E8E8',color:'#3B3B3B'}"
        >
          <el-table-column prop='supplierName' label='供应商名称' align='center'
                           show-overflow-tooltip />

          <el-table-column prop='portName' label='港口名称' align='center'
                           show-overflow-tooltip />
          <el-table-column prop='standingBookMonth' label='台账月' align='center'
                           show-overflow-tooltip />
          <el-table-column prop='batchNumber' label='批次号' align='center' width='110px'
                           show-overflow-tooltip />
          <el-table-column prop='waybillNo' label='运单编号' align='center' width='110px'
                           show-overflow-tooltip />
          <el-table-column prop='frameNumber' label='车架号' align='center' width='110px'
                           show-overflow-tooltip />
          <el-table-column prop='brandName' label='品牌名称' align='center'
                           show-overflow-tooltip />
          <el-table-column prop='modelName' label='型号名称' align='center' />
          <el-table-column label='进港时间' align='center' width='110px' show-overflow-tooltip>
            <template slot-scope='scope'>
              {{ scope.row.inPortDate |formatTime }}
            </template>
          </el-table-column>
          <el-table-column label='出港时间' align='center' width='110px' show-overflow-tooltip>
            <template slot-scope='scope'>
              {{ scope.row.outPortDate |formatTime }}
            </template>
          </el-table-column>
          <el-table-column label='操作' width='60px' align='center'>
            <template slot-scope='scope'>
              <i class='el-icon-error' style='font-size: 20px;'
                 @click='delLedger(scope.$index)'></i>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-dialog>

  </div>
</template>

<script>
  import {
    getPortResourceVehiclePageList, refreshPortSupplierResourcesCar,
    updatePortStandingBookMonth,
  } from '@/service/getData';
  import { formatTime, getSessionStore } from '@/config/mUtils';
  import stockpileAccount from '@/views/settle/supplier/components/stockpileAccount.vue';
  import otherAdd from './otherAdd.vue';
  import { baseUrl } from '@/config/env';
  import ImportStatement from '@/views/settle/entrust/components/import-statement';
  import refuteResourcesCarAccount
    from '@/views/settle/supplier/components/refuteResourcesCarAccount';

  export default {
    components: {
      refuteResourcesCarAccount,
      ImportStatement,
      otherAdd,
      stockpileAccount,
    },
    data() {
      return {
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
        form: {
          supplierName: '', // 供应商名称
          standingBookMonth: '', // 台账月
          batchNumber: '', // 批次号
          waybillNo: '', // 运单编号
          brandName: '', // 品牌
          personnelName: '', // 船舶名称
          voyageNumber: '', // 航次
          portName: '', // 作业港口
          planStartDate: '',
          planEndDate: '',
          isReconciliation: '', // 是否生成账单
          page: 1,
          rows: 50,
        },
        jhrq: '',
        total: 0,
        tableLoad: false,
        TableDatas: [],
        checkList: [], // 导入生成账单 选择数据
        visible: false, // 导入生成账单 筛选条件显示
        settlement: '', // 生成对账单时的结算方式

        importShow: false,
        activeName: 'information', // 标签页
        otherAddFlag: false,
        isDisabled: false, // 是否启用合同价
        informationData: {
          supplier: '', // 供应商
          // Settlement:'',//结算方式
          sumIncluded: '', // 合计含税费用
          sumNotIncluded: '', // 合计不含税费用
          sumBudget: '', // 合计含税预结算费用
          sumNotBudget: '', // 合计不含税预结算费用
          title: '', //
          isInvoicing: 0, // 是否抵扣开票
          Invoicing: '', // 选择抵扣费用
          Deductible: '', // 抵扣费用
          remark: '',
        },
        checkLoad: false,
        notTableData: [],
        otherTableData: [],
        checkTableData: [],
        otherIncluded: 0, // 其他费用合计
        otherNotIncluded: 0, // 其他费用合计
        sumContract: 0, // 作业费用合计
        sumNotIncluded: 0,
        sumBudget: 0,
        sumNotBudget: 0,
        oldSupplier: '', // 原供应商
        stepData: [
          {
            title: '张三发起',
            time: '2021-9-30 14:09:23',
            state: '',
            remark: '',
          },
          {
            title: '财务部 张三通过',
            time: '2021-9-30 14:09:23',
            state: 'success',
            remark: '原因xxxxxx',
          },
          {
            title: '技术部 李四拒绝',
            time: '2021-9-30 14:09:23',
            state: 'failure',
            remark: '原因xxxxxx',
          },
          {
            title: '张三重新发起',
            time: '2021-9-30 14:09:23',
            state: '',
            remark: '',
          },
        ],
        addFlag: false,
        rules: {
          title: {
            required: true,
            message: '请输入对账单标题',
            trigger: 'blur',
          },
          isInvoicing: {
            required: true,
            message: '请选择是否抵扣开票',
            trigger: 'blur',
          },
          Invoicing: {
            required: true,
            message: '请选择抵扣费用数据',
            trigger: 'blur',
          },
          Deductible: {
            required: true,
            message: '请输入抵扣费用',
            trigger: 'blur',
          },
          IsoilPrice: {
            required: true,
            message: '请选择是否启用油价',
            trigger: 'blur',
          },
        },
        // 修改台账月
        ledgerVisible: false,
        ledgerLoad: false,
        ledger: '',
        ledgerData: [],
        importLoading: false,
      };
    },
    computed: {
      stepState() {
        return function(state) {
          switch (state) {
            case '':
              return 'wait';
            case 'success':
              return 'success';
            case 'failure':
              return 'error';
          }
        };
      },
      sumIncluded() {

      },
    },
    watch: {
      checkTableData(val) {
        console.log(val);
        this.sumContract = this.calculation(val, 'Contract');

        this.sumNotIncluded = this.calculation(val, 'sumNotIncluded');
        this.sumBudget = this.calculation(val, 'sumBudget');
        this.sumNotBudget = this.calculation(val, 'sumNotBudget');

        this.informationData.sumIncluded = this.sumContract + this.otherIncluded;
        this.informationData.sumNotIncluded = this.sumNotIncluded + this.otherNotIncluded;
        this.informationData.sumBudget = this.sumBudget + this.otherNotIncluded;
        this.informationData.sumNotBudget = this.sumNotBudget + this.otherNotIncluded;

        this.decideContract(val, this.otherTableData);
        this.informationData.supplier = this.checkTableData[0].Waybill;
        this.oldSupplier = this.checkTableData[0].Waybill;
      },
      otherTableData(val) {
        this.otherIncluded = this.calculation(val, 'included');
        this.otherNotIncluded = this.calculation(val, 'notIncluded');

        this.informationData.sumIncluded = this.sumContract + this.otherIncluded;
        this.informationData.sumNotIncluded = this.sumNotIncluded + this.otherNotIncluded;
        this.informationData.sumBudget = this.sumBudget + this.otherNotIncluded;
        this.informationData.sumNotBudget = this.sumNotBudget + this.otherNotIncluded;

        this.decideContract(this.checkTableData, val);
      },
    },
    filters: {
      formatTime(val) {
        if (val) {
          return formatTime(val, 'yyyy-mm-dd ');
        }
        return '';
      },
    },
    created() {
      this.init();
    },
    methods: {
      // 计划开始-结束日期验证
      dateChange(val) {
        if (this.form.planEndDate && this.form.planStartDate && (this.form.planEndDate <= this.form.planStartDate)) {
          if (val === this.form.planStartDate) this.form.planStartDate = '';
          if (val === this.form.planEndDate) this.form.planEndDate = '';
          this.$forceUpdate();
          return this.$message.warning('结束日期必须大于开始日期！');
        }
      },
      // 导出数据
      exportData() {
        let token = getSessionStore('token');
        window.location.href = `${baseUrl}/platform/settlement/supplierPortOperation/exportResourcesCarXls?access_token=${token}&supplierName=${this.form.supplierName}&batchNumber=${this.form.batchNumber}&waybillNo=${this.form.waybillNo}&standingBookMonth=${this.form.standingBookMonth}&brandName=${this.form.brandName}&personnelName=${this.form.personnelName}&voyageNumber=${this.form.voyageNumber}&portName=${this.form.portName}&planStartDate=${this.form.planStartDate}&planEndDate=${this.form.planEndDate}&isReconciliation=${this.form.isReconciliation}`;
      },
      async init() {
        this.tableLoad = true;
        const {
          data: {
            records,
            total,
          },
          status,
          message,
        } = await getPortResourceVehiclePageList(this.form);
        this.tableLoad = false;
        if (status !== 0) return this.$message.error(message);
        this.total = total;
        this.TableDatas = records;
      },
      // 生成对账单按钮
      addBtn() {
        if (this.checkTableData.length === 0) return this.$message.warning('请至少选择一条结算数据！');
        let  supplierFlag= false; // 供应商
        let taxFlag = false; // 税率
        let reconciliationFlag = false; // 是否生成对账单
        if (this.checkTableData.length > 0) {
          const {
            supplierId,
            taxRate,
          } = this.checkTableData[0];
          this.checkTableData.forEach((item) => {
            if (item.supplierId !== supplierId) {
              supplierFlag = true;
            }
            if (item.taxRate !== taxRate) {
              taxFlag = true;
            }
            if (item.isReconciliation) {
              reconciliationFlag = true;
            }
          });
        }
        if (supplierFlag) return this.$message.warning('只能选择同一家供应商数据！');
        if (reconciliationFlag) return this.$message.warning('部分数据已生成对账单！');
        if (taxFlag) return this.$message.warning('部分数据税率不相等！');

        this.$confirm('请选择结算方式', '提示', {
          confirmButtonText: '合同价',
          cancelButtonText: '预结算',
          distinguishCancelAndClose: true,
          type: 'warning',
        })
          .then(() => {
            let type = false;
            this.checkTableData.forEach((item) => {
              if (!item.taxContractPrice || item.taxContractPrice == '' || !item.contractPrice || item.contractPrice == '') {
                return type = true;
              }
            });
            if (type) {
              this.$message.warning('操作失败，部分数据未拥有合同价！');
              return;
            }
            this.settlement = 1;
            // 生成对账单弹窗显示
            this.addFlag = true;
            this.$nextTick(() => {
              this.$refs.refuteResourcesCarAccount.init(this.checkTableData, 12);
            });
            // 判断是否是导入生成对账单
            this.importShow = false;
          })
          .catch((action) => {
            if (action == 'close') return false;
            let type = false;
            let state = false;
            this.checkTableData.forEach((item) => {
              if (item.taxContractPrice && item.taxContractPrice != '' && item.contractPrice && item.contractPrice != '') {
                return type = true;
              }
            });
            if (type) return this.$message.warning('部分数据只能使用合同价！');
            this.checkTableData.forEach((item) => {
              if (!item.taxPreparePrice || item.taxPreparePrice == '' || !item.preparePrice || item.preparePrice == '') {
                return state = true;
              }
            });
            if (state) return this.$message.warning('操作失败，部分数据未拥有预结算价！');
            this.settlement = 2;
            // 生成对账单弹窗显示
            this.addFlag = true;
            this.$nextTick(() => {
              this.$refs.refuteResourcesCarAccount.init(this.checkTableData, 12);
            });
            // 判断是否是导入生成对账单
            this.importShow = false;
          });
        // this.addFlag = true;
        // this.$nextTick(() => {
        //   传入表格数据
        // this.$refs.refuteResourcesCarAccount.init(this.checkTableData, 12);
        // });
      },
      // 刷新结算按钮
      async addResetBtn() {
        this.tableLoad = true;
        // 接口需修改
        const {
          status,
          message,
        } = await refreshPortSupplierResourcesCar();
        this.tableLoad = false;
        status === 0 ? this.$message.success(message) : this.$message.error(message);
      },
      searchBtn() {
        this.form.page = 1;
        this.init();
      },
      resetBtn() {
        for (const argumentsKey in this.form) {
          this.form[argumentsKey] = '';
        }
        this.jhrq = [];
        this.form.page = 1;
        this.form.rows = 10;
      },
      contractSizeChange(row) {
        this.form.rows = row;
      },
      contractCurrentChange(page) {
        this.form.page = page;
      },

      getSummaries(param) {
        const {
          columns,
          data,
        } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 0) {
            sums[index] = '合计';
          } else if (index >= 11) {
            const values = data.map(item => Number(item[column.property]));
            if (!values.every(value => isNaN(value))) {
              sums[index] = values.reduce((prev, curr) => prev + curr, 0);
            }
            console.log(column);
          }
        });
        return sums;
      },
      /* deleteClick(index) {
        this.checkTableData2.splice(index, 1);
      }, */
      // 导入
      importClick(index, row) {
        this.visible = false;
        this.importShow = true;
        this.addFlag = true;
      },
      // 多选事件触发
      handleCurrentChange(val) {
        this.checkTableData = val;

        let Waybill = '';
        const array = val.filter((item, index) => {
          if (index === 0) Waybill = item.Waybill;
          return Waybill !== item.Waybill;
        });
        // 筛选  供应商相同数据
        this.checkTableData = val.filter(item => Waybill === item.Waybill);
        array.forEach((value) => {
          // 只有使用表格原数据，才会生效   从表格原数据中赛选
          this.$message.warning('只能选择相同的供应商');
          this.$refs.multipleTable.toggleRowSelection(this.TableDatas.find(item => value.id === item.id), false);
        });

        // this.$refs.refuteResourcesCarAccount.calculation()
      },
      handleCurrentChangeAll(val) {
        this.checkTableData = val;
        console.log(val);
        console.log(this.checkTableData);

        // this.$refs.refuteResourcesCarAccount.calculation()
      },
      tableRowClassName({ row }) {
        if (this.sumContract !== this.sumNotIncluded && this.importShow) {
          return 'ui-warning-row';
        }
        return '';
      },

      selectChange() { // 勾选
        // 先清空选择
        this.$refs.multipleTable.clearSelection();
        this.$nextTick(() => {
          this.checkTableData.forEach((row) => {
            // 只有使用表格原数据，才会生效   从表格原数据中赛选
            this.$refs.multipleTable.toggleRowSelection(this.TableDatas.find(item => row.id === item.id));
          });
        });
      },
      dialogClose() {
        // this.activeName = 'information';
        this.addFlag = false;// 关闭窗口
        // 清空
        // for (const informationDataKey in this.informationData) {
        //   this.informationData[informationDataKey] = '';
        // }
        // 清除提示
        // this.$refs.ruleForm.resetFields();
      },
      calculation(table, zi) {
        let sum = 0;
        table.forEach((item, index) => {
          sum += Number(item[zi]);
          console.log(sum);
        });
        return sum;
      },
      deleteClick(index, flag) {
        if (flag === 1) {
          const array = this.checkTableData.splice(index, 1);

          array.forEach((item) => {
            this.notTableData.push(item);
          });
          console.log(this.notTableData);
          this.selectChange();
        } else {
          this.otherTableData.splice(index, 1);
          this.$refs.otherAdds.toggleSelection();
        }
      },
      otherAddClick() {
        this.otherAddFlag = true;
      },
      otherData(value) {
        this.otherTableData = value;
      },
      addWaybill(index) {
        const a = this.notTableData.splice(index, 1);
        this.checkTableData.push(a[0]);
        this.selectChange();
      },
      //  判断 不/含税合同价是否为空  value  value2其他费用
      decideContract(value, value2) {
        let flag = true;
        value.forEach((item, index) => {
          if (item.Contract === null || item.sumNotIncluded === null) {
            // 是否禁用选项
            this.isDisabled = true;
            flag = false;
            console.log(this.isDisabled);
            this.informationData.Settlement = 2;
            throw new Error('不/含税合同价为空');
          } else {
            flag = true;
          }
        });
        value2.forEach((item) => {
          if (item.included === null || item.notIncluded === null) {
            // 是否禁用选项
            this.isDisabled = true;
            flag = false;
            console.log(this.isDisabled);
            this.informationData.Settlement = 2;
            // 终止foreach 并且不执行后面的代码
            throw new Error('不/含税合同价为空');
          } else {
            flag = true;
          }
        });

        if (flag) {
          this.isDisabled = false;
        }
      },
      // 修改台账月 -- 打开弹窗
      ledgerRevise() {
        if (!this.checkTableData.length || this.checkTableData.length == 0) return this.$message.error('请选择至少一条数据！');
        if (this.checkTableData.length > 100) return this.$message.error('最多选择100条数据！');
        this.ledgerData = this.checkTableData;
        this.ledgerVisible = true;
      },
      // 修改台账月 -- 删除
      delLedger(index) {
        this.ledgerData.splice(index, 1);
      },
      // 修改台账月 -- 确认
      async ledgerChange() {
        const params = {
          standingBookMonth: this.ledger,
          childs: [],
        };
        this.ledgerData.forEach((res) => {
          params.childs.push({ id: res.id });
        });
        const {
          status,
          message,
        } = await updatePortStandingBookMonth(params);
        if (status !== 0) return this.$message.warning(message);
        this.$message.success(message);
        this.ledgerVisible = false;
        this.searchBtn();
      },
      // 修改台账月 -- 取消(关闭弹窗)
      ledgerClose() {
        this.ledger = '';
        this.ledgerData = [];
        this.ledgerVisible = false;
      },
      // 生产对账点 确认
      accountAdd() {
        if (this.checkTableData.length <= 0) return this.$message.warning('作业费用不能为空');

        this.$refs.ruleForm.validate((valid) => {
          if (valid) {
            this._customerAdd();
          } else {

          }
        });
      },
      // 关闭弹窗并刷新页面
      closeDialogAndSearch() {
        this.dialogClose();
        this.searchBtn();
      },
      download() {
        window.location.href = '/file/港口过驳导入模板(资源车) .xlsx';
      },
      changeImportLoading(flag) {
        this.importLoading = flag;
      },
    },
  };
</script>


<style lang='scss' scoped>
  .stockpile {
    width: 100%;
    /*padding:20px 15px 0 25px;*/
    height: 100%;

    .exportButton {
      span {
        color: rgba(51, 136, 255, 1);
        margin-right: 10px;
        font-size: 14px;

        &:hover {
          cursor: pointer;
        }
      }
    }

    ::v-deep .el-table__header .has-gutter tr .el-table-column--selection .cell .el-checkbox::after {
      color: #606266;
      content: "全选";
      font-size: 12px;
      margin-left: 2px;

    }

    .nav {
      width: 100%;
      display: flex;
      align-items: center;
      overflow: hidden;

      .flex1 {
        flex: 1;
      }

      .el-input {
        width: 150px;
      }

      .el-select {
        width: 150px;
      }

      ::v-deep {
        label.el-form-item__label {
          line-height: 30px;
          font-weight: 500;
          color: #101010;
        }

        .el-form-item__content {
          line-height: 30px;
        }
      }
    }

    ::v-deep .importBill {
      width: 100%;
      padding: 10px 16px 20px 20px;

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

      .el-table td, .el-table th {
        padding: 0;
      }

      .el-tabs__item.is-active {
        color: #335483
      }

      .el-tabs__item {
        font-weight: bold !important;
      }

      cell {
        font-size: 10px;
        padding: 0;
      }

      .el-table .ui-warning-row {
        background-color: #fef0f0 !important;
      }

      .el-table--enable-row-hover .el-table__body tr.ui-warning-row:hover > td {
        background-color: #fef0f0 !important;
      }

      .el-table .ui-warning-row .cell {
        color: red;
      }

      .information {
        /*width: 83%;*/
        .el-form-item__label {
          font-weight: 700;
        }

        .el-input {
          width: 56%;
        }

        .el-form-item {
          margin-bottom: 9px;
        }

        .icon {
          color: red;
          font-size: 20px;
          margin-left: 20px;

          span {
            font-size: 15px;
          }
        }

      }

      .cost {
        .iconError {
          font-size: 20px;

          i:hover {
            color: #00e1ff;
          }
        }
      }

      .operation {
        display: flex;
        flex-direction: column;
        margin-top: 20px;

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
          padding-right: 20px;

          .el-button--mini {
            padding: 4px 4px;
          }
        }
      }

      .otherCost {
        .total {
          .otherAdd {
            color: rgba(51, 136, 255, 1);
            text-align: right;

            &:hover {
              cursor: pointer;
            }
          }
        }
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
      overflow: auto;
      max-height: 75vh;
      color: #606266;
    }

    .el-form--inline .el-form-item {
      margin-bottom: 5px;
    }

  }

  .stockpile .importBill .operation {
    margin-top: 0px !important;
    padding: 0px;
  }

  .stockpile .importBill .operationTable {
    padding-right: 0px !important;
  }

  .ledger {
    padding: 20px;

    .leader-input {
      display: inline-block;
      width: 100%;
      margin-bottom: 15px;

      span {
        display: inline-block;
        width: 100px;
      }

      ::v-deep {
        .el-input.el-input--small {
          display: inline-block;
          width: 200px;
        }
      }
    }

    ::v-deep {
      .el-table td {
        padding: 5px;
      }

      .el-table td, .el-table th {
        font-size: 13px;
        padding: 5px;
      }
    }
  }
</style>
