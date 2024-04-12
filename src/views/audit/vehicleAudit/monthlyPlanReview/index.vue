<template>
  <div class="mainContainer" v-if="pageState == 1">
    <div class="nav">
      <div class="navContainer" style="width: 220px">
        <p>标题：</p>
        <el-input v-model="title" size="mini" placeholder="请输入标题" style="width: 160px" />
      </div>
      <div class="navBtn">
        <el-button size="small" class="searchBtn" @click="searchBtn">查询</el-button>
        <el-button size="small" class="resetBtn" @click="resetBtn">重置</el-button>
      </div>
    </div>
    <div class="content">
      <div class="tableContainer">
        <el-table v-loading="tableLoad" :data="TableDatas" style="width: 100%" ref="registerTable"
                  border  :header-cell-style="{ color: '#3B3B3B', 'font-size': '13px', height: '48px', background: '#E8E8E8' }"
                  :cell-style="{ color: '#7F7F7F', 'font-size': '13px', height: '52px' }"
                  @selection-change='selectionDataChange'
                  :row-style="rowStyle" >
          <el-table-column type='selection' align='center' width='50' />
          <el-table-column label="序号" align="center" type="index" width="50px" />
          <el-table-column prop="title" label="标题" align="center" />
          <el-table-column prop="auditStatus" label="审核状态" align="center" :formatter="getAuditStatus"/>
          <el-table-column prop="lockingType" label="锁定状态" align="center" :formatter="getLockingType"/>
          <el-table-column prop="createTime" label="创建时间" align="center" />
          <el-table-column label="操作" width="320" align="center">
            <template slot-scope="scope">
              <div style="display: flex; align-items: center; padding-left: 10px">
                <el-button size="mini" class="searchBtn" type="primary" @click="detailClick(scope.row)">详情</el-button>
                <el-button size="mini" type="primary" v-if="scope.row.auditStatus === 1" @click="auditClick(scope.row,2)">同意</el-button>
                <el-button size="mini" type="danger" v-if="scope.row.auditStatus === 1" @click="auditClick(scope.row,3)">拒绝</el-button>
                <el-button size="mini" type="primary" @click="historyClick(scope.row)">历史审核记录</el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="paginationContainer">
        <span>共{{ total }}条</span>
        <el-pagination background :page-sizes="[10, 20, 30, 40]" layout="sizes,prev, pager, next,jumper" :total="total" @size-change="contractSizeChange" @current-change="contractCurrentChange" @prev-click="contractCurrentChange" @next-click="contractCurrentChange" />
      </div>
    </div>
    <el-dialog :title="detailTitle" :visible.sync="detailDialogVisible" width="600px" center>
      <div class="detail">
        <div class='baseInfo'>
          <div class='baseInfoTitle'>
            <div class='line' />
            <span>审核信息</span>
          </div>
          <steps :step-data='stepData' :step-state='stepState' />
        </div>
      </div>
    </el-dialog>
    <!-- 审核原因 -->
    <el-dialog :title='opinionTitle' :visible.sync='opinionVisible' width='550px' center
               :close-on-click-modal='false' top='30vh'>
      <div class='reasonContainer'>
        <div style='display: flex;padding-bottom: 20px;'>
          <span class='span1' style='width: 70px;'><span style='color:red'>*</span>原因：</span>
          <el-input
            type='textarea'
            style='width:100%;'
            v-model='opinion'
            placeholder='请填写同意/拒绝原因'
            autocomplete='off'
            size='small'
          />
        </div>
        <div class='reasonBtn'>
          <el-button size='medium' class='searchBtn' type='primary' @click='opinionClick'>确认
          </el-button>
          <el-button size='medium' class='resetBtn' type='danger' @click='opinionVisible=false'>取消
          </el-button>
        </div>
      </div>
    </el-dialog>
  </div>
  <div v-else>
    <div class="btn">
      <el-button @click="typeYearFun('launchedName')" :class="launchedClass">下水小计</el-button>
      <el-button @click="typeYearFun('upstreamName')" :class="upstreamClass">上水小计</el-button>
    </div>
    <div >
      <detailYearInfo v-if="showYearTable" ref="yearRef" :tableName="tableName" :fieldName="fieldName" :rowData="selectedDatas"  @changePage="changePage"  />
    </div>
  </div>
</template>

<script>
import {detailPlan, examinePassFail, getPlanPageList} from '@/service/vehiclelog';
import { formatDateTime } from '@/config/mUtils';
import {update} from "@/service/basicfile";
import detailYearInfo from "./components/detailYearInfo.vue"
import steps from '@/components/steps';
import {postStatementAudit} from "@/service/getData";

export default {
  components: {
    detailYearInfo,steps
  },

  data() {
    let validateNum = function (rule, value, callback) {
      if (Number(value) < 0) {
        callback(new Error('托运数量必须大于0'));
      }
      callback();
    };
    let validateIncome = function (rule, value, callback) {
      if (Number(value) < 0) {
        callback(new Error('计划收入必须大于0'));
      }
      callback();
    };
    return {
      showYearTable: true,
      pageState: 1,
      tableLoading: false,
      title: '',
      planType: 0,
      yearIpt: '',
      yearIpt2: '',
      stateIpt: '',
      stateOption: [
        { value: '', label: '全部' },
        { value: '0', label: '待审核' },
        { value: '1', label: '已审核' },
        { value: '-1', label: '未通过' },
      ],
      tableLoad: false,
      TableDatas: [],
      selectedData: [],
      page: 1,
      size: 10,
      total: 0,
      brandOption: [
        { id: '111', name: '品牌1', label: '品牌1' },
        { id: '222', name: '品牌2', label: '品牌2' },
        { id: '333', name: '品牌3', label: '品牌3' },
      ],
      rules: {
        // time: [{ required: true, message: this.planType === 1 ? '请选择年计划时间' : '请选择月计划时间', trigger: 'blur' }],
        // brand: [{ required: true, message: '请选择托运品牌', trigger: 'change' }],
        title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
        // num: [
        //   { required: true, message: '请输入托运数量', trigger: 'blur' },
        //   { validator: validateNum, trigger: 'blur' },
        // ],
        // income: [
        //   { required: true, message: '请输入计划收入', trigger: 'blur' },
        //   { validator: validateIncome, trigger: 'blur' },
        // ],
      },
      detailDialogVisible: false,
      detailTitle: '',
      stepData: [],
      selectedDatas:{},
      tableName: 'launchedName',
      fieldName: 'launchedName',
      launchedClass: 'btn-launched',
      upstreamClass: 'btn-upstream',
      launchedActiveClass: 'btn-launched-active',
      upstreamActiveClass: 'btn-upstream-active',
      opinionTitle: '',
      opinion: '',
      opinionVisible: false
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
    getTime() {
      return function (time) {
        return formatDateTime(time, 'yyyy年mm月dd日 hh:ii:ss');
      };
    },
  },
  mounted() {
    this.launchedClass = this.launchedActiveClass;
  },
  methods: {
    changePage(type) {
      this.pageState = type;
    },
    typeYearFun(type){
      this.tableName = this.selectedDatas[type]
      this.fieldName = type
      this.showYearTable = false
      this.launchedClass = this.launchedActiveClass;
      this.upstreamClass = this.upstreamActiveClass;
      setTimeout(()=>{
        this.showYearTable = true
      })
      if (type === 'launchedName') {
        this.launchedClass = this.launchedActiveClass;
        this.upstreamClass = 'btn-upstream'
      } else if (type === 'upstreamName') {
        this.upstreamClass = this.upstreamActiveClass;
        this.launchedClass = 'btn-launched'
      }
    },
    getAuditStatus(r,c,cellValue){
      switch (cellValue){
        case 0:
          return '已保存'
        case 1:
          return '提交审核'
        case 2:
          return '审核通过'
        case 3:
          return '未通过审核'
      }
    },
    getLockingType(r,c,cellValue){
      switch (cellValue){
        case 0:
          return '未锁定'
        case 1:
          return '锁定'
      }
    },
    update,
    btnClick(type) {},
    selectionDataChange(selection) {
      this.selectedData = selection;
    },
    rowStyle({ row }) {
      return this.selectedData.includes(row) ? { background: 'rgb(197 226 255)' } : {};
    },
    //查询
    searchBtn() {
      this.page = 1;
      this._planPageList();
    },
    async _planPageList() {
      this.tableLoad = true;
      const obj = {
        title: this.title,
        // startTime: this.yearIpt,
        // endTime: this.yearIpt2,
        // state: this.stateIpt,
        // type: this.planType,
        rows: this.size,
        page: this.page,
      };
      const res = await getPlanPageList(obj);
      this.tableLoad = false;
      if (res.status !== null) return this.$message.error(res.message);
      this.TableDatas = res.data.records;
      this.total = res.data.total;
    },
    resetBtn() {
      this.title = '';
    },
    contractSizeChange(sizes) {
      this.size = sizes;
      this._planPageList();
    },
    contractCurrentChange(page) {
      this.page = page;
      this._planPageList();
    },
    //详情
    async detailClick(row) {
      this.pageState = 2;
      this.selectedDatas = row
      this.tableName = this.selectedDatas['launchedName']
    },
    //同意
    auditClick(row,type){
      this.$confirm(`确认${type ? '同意' : '拒绝'}当前审核吗`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.id = row.id;
          this.opinion = ''
          this.auditStatus = type
          type ? this.opinionTitle = '同意原因' : this.opinionTitle = '拒绝原因';
          this.opinionVisible = true;
        })
        .catch(() => {
        });
    },
    async opinionClick() {
      this.opinion = this.opinion.trim();
      if (!this.opinion) return this.$message.warning(this.opinionTitle === '同意原因' ? '请填写同意原因！' : '请填写拒绝原因!');
      const {
        status,
        message,
      } = await examinePassFail({
        id: this.id,
        opinion: this.opinion,
        auditStatus: this.auditStatus,
        // reviewResult: this.opinionTitle === '同意原因' ? 'AGREE' : 'REFUSE',
      });
      if (status !== 0) return this.$message.error(message);
      this.$message.success(message);
      this.opinionVisible = false;
      this._planPageList()
    },
    //历史记录
    async historyClick(row) {
      this.detailDialogVisible = true
      this.detailTitle = '历史审核记录'
      let res = await detailPlan(row.id)
      if (res.status !== 0) return this.$message.error(res.message);
      // 审核信息
      this.stepData = [];
      if (res.data && res.data.length > 0) {
        res.data.forEach((item) => {
          let status = '',
            temp = {
              title: '',
              time: '',
              state: '',
              remark: '',
            },
            text = '取消审核';
          if (item.status == 1) {
            text = '发起';
          }
          if (item.status == 0) {
            text = '解锁';
          }
          if (item.status == 3) {
            status = 'failure', text = '拒绝';
            temp = {
              'title': (item.deptName || '') + ' ' + (item.auditorName || '') + ' ' + text,
              'time': (item.createTime || ''),
              'state': status,
              'remark': (item.opinion || ''),
            };
          } else if (item.status == 2) {
            status = 'success', text = '同意';
            temp = {
              'title': (item.deptName || '') + ' ' + (item.auditorName || '') + ' ' + text,
              'time': (item.createTime || ''),
              'state': status,
              'remark': (item.opinion || ''),
            };
          } else {
            temp = {
              'title': (item.auditorName || '') + ' ' + text,
              'time': (item.createTime || ''),
              'state': status,
              'remark': (item.opinion || ''),
            };
          }
          this.stepData.push(temp);
        });
      }
    }
  },
};
</script>

<style lang="scss" scoped>
.mainContainer {
  width: 100%;
  padding: 0px 15px 0 25px;
  background-color: #fff !important;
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
  .tabs {
    float: left;
    margin-left: 20px;
    margin-top: 2px;
    display: flex;
    justify-content: space-between;
    width: 245px;
    margin-bottom: 20px;
    div {
      //background: #ccc;
      width: 120px;
      height: 30px;
      line-height: 30px;
      color: #48599e;
      text-align: center;
      font-size: 13px;
      cursor: pointer;
      border: 1px solid #48599e;
      font-weight: 700;
      transition: all 0.3s;
    }
    .left {
      border-top-left-radius: 10px;
      border-bottom-left-radius: 10px;
    }
    .right {
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }
    .active {
      background: #48599e;
      color: #fff;
    }
  }
  .nav {
    width: 100%;
    // height:40px;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    ::v-deep {
      label.el-form-item__label {
        font-weight: 500;
        color: #101010;
      }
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
        .el-table .cell {
          padding: 0;
        }
        .el-table th {
          padding: 0;
        }
        .el-table td {
          padding: 0;
        }
        .el-table th > .cell {
          font-weight: 700 !important;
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
  .detail {
    width: 100%;
    padding: 10px 0 20px 20px;
    max-height: 80vh;
    overflow: auto;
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
        .el-table td,
        .el-table th {
          padding: 0;
        }
        .cell {
          font-size: 10px;
          padding: 0;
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
      }
    }
  }
  .depart {
    width: 100%;
    padding: 20px 10px;
    ::v-deep {
      .el-form-item__label {
        font-weight: 700;
      }
      .el-input__inner {
        border: none;
      }
      .el-form-item__label {
        padding: 0;
      }
      .el-form-item__content {
        position: relative;
      }
    }
    hr {
      margin: 0;
      position: absolute;
      width: 100%;
      bottom: 5px;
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
    .el-dialog__header {
      padding: 9px 20px 9px;
      background: #335483;
    }
    .el-dialog__title {
      line-height: 24px;
      font-size: 14px;
      color: #ffffff;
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
}
.tabs {
  float: left;
  margin-left: 20px;
  margin-top: 2px;
  display: flex;
  justify-content: space-between;
  width: 245px;
  margin-bottom: 20px;
  div {
    //background: #ccc;
    width: 120px;
    height: 30px;
    line-height: 30px;
    color: #48599e;
    text-align: center;
    font-size: 13px;
    cursor: pointer;
    border: 1px solid #48599e;
    font-weight: 700;
    transition: all 0.3s;
  }
  .left {
    border-top-left-radius: 10px;
    border-bottom-left-radius: 10px;
  }
  .right {
    border-top-right-radius: 10px;
    border-bottom-right-radius: 10px;
  }
  .active {
    background: #48599e;
    color: #fff;
  }
}
.btn-launched {
  //background-color: #f0f0f0; /* 初始颜色 */
  color: black; /* 初始文字颜色 */
}
.btn-launched-active {
  background-color: skyblue; /* 活动状态颜色 */
  color: black; /* 活动状态文字颜色 */
}
.btn-upstream {
  //background-color: #f0f0f0; /* 初始颜色 */
  color: black; /* 初始文字颜色 */
}
.btn-upstream-active {
  background-color: skyblue; /* 活动状态颜色 */
  color: black; /* 活动状态文字颜色 */
}
</style>
