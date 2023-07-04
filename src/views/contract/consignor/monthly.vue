<template>
  <div class='consignor-monthly'>
    <div class='nav'>
      <el-form :model='form' label-width='80px' :inline='true' class='demo-form-inline flex1'>
        <el-form-item label='车队名称:'>
          <el-input v-model='form.name' size='mini' placeholder='请输入车队名称'></el-input>
        </el-form-item>
        <!--        <el-form-item label="扣款原由:">-->

        <!--          &lt;!&ndash;          <el-select v-model="form.type" size="mini" placeholder="请输入扣款原由">&ndash;&gt;-->
        <!--          &lt;!&ndash;            <el-option label="销售价格" value="1"></el-option>&ndash;&gt;-->
        <!--          &lt;!&ndash;            <el-option label="采购价格" value="2"></el-option>&ndash;&gt;-->
        <!--          &lt;!&ndash;            <el-option label="价格调整" value="3"></el-option>&ndash;&gt;-->
        <!--          &lt;!&ndash;          </el-select>&ndash;&gt;-->
        <!--          <el-input v-model="form.type" size="mini" placeholder="请输入扣款原由"></el-input>-->
        <!--        </el-form-item>-->
        <el-form-item label='创建时间:'>
          <el-date-picker
            v-model='form.time'
            type='date'
            size='mini'
            placeholder='请选择创建时间'
            value-format='yyyy-MM-dd'>
          </el-date-picker>
        </el-form-item>
        <el-form-item label='状态:'>

          <el-select v-model='form.status' filterable size='mini' placeholder='请选择状态'>
            <el-option label='待审核' value='1'></el-option>
            <el-option label='已通过' value='2'></el-option>
            <el-option label='已拒绝' value='3'></el-option>
            <el-option label='已取消' value='4'></el-option>
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button size='small' class='searchBtn' @click='searchBtn'>查询</el-button>
          <el-button size='small' class='resetBtn' @click='resetBtn'>重置</el-button>
          <el-button size='small' type='primary' @click='addBtn'>新增</el-button>
        </el-form-item>

      </el-form>
    </div>
    <div class='content'>
      <div class='tableContainer'>
        <el-table
          v-loading='tableLoad'
          :data='TableDatas'
          style='width: 100%'
          border
          stripe
          :header-cell-style="{color:'#3B3B3B','font-size':'13px','height':'48px',background:'#E8E8E8'}"
          :cell-style="{'color':'#7F7F7F','font-size':'13px','height':'52px',}"
        >
          <el-table-column label='序号' align='center' width='50px'>
            <div slot-scope='scope'>{{ scope.$index + 1 }}</div>
          </el-table-column>
          <el-table-column prop='fullName' label='考核类型' align='center' />
          <el-table-column prop='referred' label='考核单位' align='center' />
          <el-table-column prop='nameTell' label='被考核周期' align='center' />
          <el-table-column prop='nameTell' label='合计得分' align='center' />
          <el-table-column prop='nameTell' label='创建时间' align='center' />
          <el-table-column prop='state' label='状态' align='center' />
          <el-table-column label='操作' width='250' align='center'>
            <template slot-scope='scope'>
              <div style='display:flex;align-items:center;padding-left: 10px'>
                <el-button size='mini' class='searchBtn' type='primary'
                           @click='detailClick(scope.$index, scope.row)'>详情
                </el-button>
                <el-button size='mini' class='yellow-bg'
                           @click='modifyClick(scope.$index, scope.row)'>修改
                </el-button>
                <el-button size='mini' type='danger' @click='rejectClick(scope.$index, scope.row)'>
                  取消申请
                </el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class='paginationContainer'>
        <el-pagination
          background
          :page-sizes='[10, 20, 30, 40]'
          layout='total, sizes, prev, pager, next, jumper'
          :total='total'
          @size-change='contractSizeChange'
          @current-change='contractCurrentChange'
          :current-page.sync='form.page'
          :page-size='form.rows'
        />
      </div>
    </div>
    <el-dialog :title='dialogTitle' :visible.sync='addflag' width='700px' center
               @close='dialogClose'>
      <div class='add'>
        <div class='baseInfo'>

          <div class='baseInfoContent'>

            <el-form :model='modifyData' label-width='110px' label-position='right' :rules='rules'
                     ref='ruleForm' class='demo-ruleForm'>
              <div-border label='基础信息' prop='plan'>
                <div class='yang'>
                  <el-form-item label='考核类型:' prop='type' style='margin-top: 15px'>
                    <el-radio-group v-model='modifyData.type'>
                      <el-radio :label='1'>车队</el-radio>
                      <el-radio :label='2'>船舶</el-radio>
                      <el-radio :label='3'>仓库</el-radio>
                    </el-radio-group>
                  </el-form-item>
                  <el-form-item label='考核单位:' prop='type'>
                    <el-select v-model='form.type' filterable size='mini' placeholder='请选择考核单位'>
                      <el-option label='托运商1' value='1'></el-option>
                      <el-option label='托运商2' value='2'></el-option>
                      <el-option label='托运商3' value='3'></el-option>
                    </el-select>
                  </el-form-item>
                  <el-form-item label='考核周期:' prop='name'>
                    <el-date-picker
                      v-model='modifyData.name'
                      type='daterange'
                      range-separator='至'
                      start-placeholder='请选择开始日期'
                      end-placeholder='请选择结束日期'
                      value-format='yyyy-MM-dd'>
                    </el-date-picker>
                    <!--                    <el-input v-model="modifyData.name" size="mini" placeholder="请简单描述扣款原由"></el-input>-->
                  </el-form-item>

                  <el-form-item label='备注:'>
                    <el-input
                      type='textarea'
                      :autosize='{ minRows: 2, maxRows: 6}'
                      placeholder='请详细描述扣款原由'
                      v-model='modifyData.content' size='mini'>
                    </el-input>
                  </el-form-item>
                  <!--                  <el-form-item label="扣款金额:"  prop="name" >-->
                  <!--                    <el-input v-model="modifyData.name" size="mini" placeholder="请简输入扣款金额"></el-input>-->
                  <!--                  </el-form-item>-->


                </div>


              </div-border>
              <div-border label='考核内容'>
                <el-table :data='operationData' border
                          :header-cell-style="{background:'#E8E8E8',color:'#3B3B3B'}"
                          style='margin-top: 20px' :span-method='arraySpanMethod'
                          :header-cell-class-name='must'>
                  <el-table-column prop='operateTime' label='指标' align='center' width='160px' />
                  <el-table-column prop='operateType' label='描述' align='center' />
                  <el-table-column prop='account' label='目标值' align='center' />
                  <el-table-column prop='score' label='评分标准' align='center' />
                  <el-table-column prop='defer' label='得分' align='center'>
                    <template slot-scope='scope'>
                      <el-input type='number' v-model.number='scope.row.defer'></el-input>
                    </template>
                  </el-table-column>
                  <el-table-column prop='remark' label='备注' align='center'>
                    <template slot-scope='scope'>
                      <el-input
                        type='textarea'
                        :autosize='{ minRows: 2, maxRows: 6}'
                        placeholder='请输入备注'
                        v-model='scope.row.remark' size='mini'>
                      </el-input>
                    </template>
                  </el-table-column>
                  <div slot='append' style='padding:13px;' class='baseInfoappend'>

                    <div style='font-weight: bolder; margin: 0 auto;width:fit-content;'>
                      合计得分:{{ totalScore() }}
                    </div>
                  </div>
                </el-table>


              </div-border>

            </el-form>
            <div class='btnContainer'>
              <el-button size='medium' class='searchBtn' :loading='addLoad' @click='addClick'>
                {{ dilogNumber === 1 ? '添加' : '修改' }}
              </el-button>
              <el-button size='medium' class='resetBtn' @click='dialogClose'>关闭</el-button>
            </div>
          </div>

        </div>

      </div>
      <el-dialog :visible.sync='dialogVisible' append-to-body>
        <img width='100%' :src='dialogImageUrl' alt=''>
      </el-dialog>
    </el-dialog>

    <el-dialog title='详情' :visible.sync='detailDialogVisible' width='623px' center>
      <div class='detail'>
        <div class='baseInfo'>
          <div class='baseInfoTitle'>
            <div class='line' />
            <span>基础信息</span>
            <p>{{ detailData.state }}</p>
          </div>
          <div class='baseInfoContent'>
            <el-form :model='detailData' label-position='left'>
              <el-form-item label='考核类型:'>
                <span>{{ detailData.number }}</span>
              </el-form-item>
              <el-form-item label='考核单位:'>
                <span>{{ detailData.referred }}</span>
              </el-form-item>
              <el-form-item label='考核周期:'>
                <span>{{ detailData.type }}</span>
              </el-form-item>
              <el-form-item label='备注:'>

                <div class='center-f'>
                  <img src=''>
                </div>
              </el-form-item>

            </el-form>
          </div>
          <div class='operation'>
            <div class='operationTitle'>
              <div class='line' />
              <span>考核内容</span>
            </div>
            <div class='operationTable'>
              <el-table :data='operationData' border
                        :header-cell-style="{background:'#E8E8E8',color:'#3B3B3B'}"
                        style='margin-top: 20px' :span-method='arraySpanMethod'>
                <el-table-column prop='operateTime' label='指标' align='center' width='160px' />
                <el-table-column prop='operateType' label='描述' align='center' />
                <el-table-column prop='account' label='目标值' align='center' />
                <el-table-column prop='score' label='评分标准' align='center' />
                <el-table-column prop='defer' label='得分' align='center'>

                </el-table-column>
                <el-table-column prop='remark' label='备注' align='center'>

                </el-table-column>
                <div slot='append' style='padding:13px;' class='baseInfoappend'>

                  <div style='font-weight: bolder; margin: 0 auto;width:fit-content;'>合计得分:</div>
                </div>
              </el-table>
            </div>
          </div>
          <div class='operation'>
            <div class='operationTitle'>
              <div class='line' />
              <span>审核信息</span>
            </div>
            <div class='operationTable'>
              <steps :step-data='stepData' :step-state='stepState' />
            </div>
          </div>
        </div>

      </div>

    </el-dialog>
  </div>
</template>

<script>
  import {
    baseUrl,
    baseImgUrl,
  } from '@/config/env';
  import uploadImg from '@/components/uploadImg';
  import divBorder from '@/components/divBorder';
  import steps from '@/components/steps';

  export default {
    components: {
      uploadImg,
      divBorder,
      steps,
    },

    data() {
      return {
        form: {
          name: '',
          type: '',
          number: '',
          customerNumber: '',
          company: '',
          time: '',
          status: '',
          page: 1,
          rows: 10,
        },
        total: 0,
        tableLoad: false,
        TableDatas: [],

        detailDialogVisible: false,
        detailData: {
          state: '待审核',
          number: '1234567',
          referred: '民生物流1',
          type: '商务合同',
          company: '重庆什么dfsdfsdfsdfsdfdfsdfsdf公司',
          price: '12345666',
          tell: '02358600000',
          mail: '3150000000@qq.com',
          area: '重庆市-渝北区',
          address: '重庆市渝北区xxx',
          name: '张晓辉',
          nameTell: '17700000000',
          time: '2021-8-31 15:25:53',
          createMan: '李忘生',
        },
        modifyData: {
          state: '待生效',
          type: '',
          content: '时代峰峻圣诞节阿萨德',
          urgency: 1,
          name: '',
          img: [],
          imgcal: [],
        },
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
        operationData: [
          {
            operateTime: '2021-8-31 15:49:58',
            operateType: '启用',
            account: '王三文',
            remark: '',
            score: 'large',
            defer: '',
          },
          {
            operateTime: '2021-8-31 15:49:58',
            operateType: '禁用',
            account: '张三丰',
            remark: '',
            score: 'large',
            defer: '',
          },
          {
            operateTime: '2021-8-31 15:49:58',
            operateType: '添加',
            account: '赵兮雪',
            remark: '',
            score: 'large',
            defer: '',
          },
        ],
        baseImgUrl: baseImgUrl + '/',
        //总计得分
        total2: 0,
        uploadUrl: '',
        dialogTitle: '',
        dialogVisible: false,
        addflag: false,
        addLoad: false,
        // 1 为添加 2 修改
        dilogNumber: 1,
        dialogImageUrl: '',
        rules: {
          plan: {
            required: true,
            message: ' ',
            trigger: 'blur',
          },
          name: [
            {
              required: true,
              message: '请输入业务名称',
              trigger: 'blur',
            },
            {
              min: 3,
              max: 9,
              message: '长度在 3 到 9 个字符',
              trigger: 'blur',
            },
          ],
          content: {
            required: true,
            message: '请输入评审需求',
            trigger: 'blur',
          },
          type: {
            required: true,
            message: '请选择评审类型',
            trigger: 'blur',
          },
          img: {
            required: true,
            message: '请选择合同照片',
            trigger: 'blur',
          },
          imgcal: {
            required: true,
            message: '请选择价格计算规则',
            trigger: 'blur',
          },

        },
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
      totalScore() {
        return () => {
          let a = 0;
          this.operationData.forEach((e) => {
            a += Number(e.defer);
          });
          return a;
        };
      },
    },
    methods: {
      init() {
        this.uploadUrl = baseUrl + '/web/attachment/upload';
      },
      addBtn() {
        // 1 为添加 2 修改
        this.dilogNumber = 1;
        this.dialogTitle = '新增价格审批';
        this.addflag = true;
      },
      searchBtn() {
        this.form.page = 1;
      },
      resetBtn() {
        for (const argumentsKey in this.form) {
          this.form[argumentsKey] = '';
        }
        this.form.page = 1;
        this.form.rows = 10;

      },
      contractSizeChange(row) {
        this.form.rows = row;
      },
      contractCurrentChange(page) {
        this.page = page;
      },
      // 详情
      detailClick(index, row) {
        this.detailDialogVisible = true;
      },
      modifyClick(index, row) {
        // 1 为添加 2 修改
        this.dilogNumber = 2;
        this.dialogTitle = '修改价格审批';
        this.addflag = true;
      },
      rejectClick() {
        this.$confirm('确认要取消日常审核吗！', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
          })
          .catch(() => {
          });
      },
      // beforeAvatarUpload(file) {
      //   const TypeArr = ['image/jpeg', 'image/png', 'image/bmp', 'image/gif', 'image/jpg']
      //   const isJPG =TypeArr.includes(file.type)
      //   const isLt10M = file.size / 1024 / 1024 < 10
      //   if (!isJPG) this.$message.error('上传图片只能为jpg/png/jpeg/bmp/gif格式')
      //   if (!isLt10M) this.$message.error('上传图片大小不能超过 10MB')
      //
      //   return isJPG && isLt10M
      // },
      // uploadChange(file, fileList){
      //   this.modifyData.img=fileList;
      // },
      // handleRemove(file,fileList) {
      //   this.modifyData.img=fileList;
      // },
      // handlePictureCardPreview(file){
      //   this.dialogImageUrl = file.url;
      //   this.dialogVisible = true;
      // },
      closeDialog() {
        this.dialogVisible = false;
      },
      addClick() {
        this.$refs.ruleForm.validate((valid, val) => {
          // if(Object.keys(val).length === 1) valid=true;
          if (valid) {
            this.addLoad = true;
            // 1 为添加 2 修改
            if (this.dilogNumber === 1) {
              console.log('添加');
              this.addLoad = false;
            } else {
              console.log('修改');
              this.addLoad = false;
            }
            this.$emit('addclose', false);
            for (const argumentsKey in this.modifyData) {
              if (argumentsKey == 'img') {
                this.modifyData[argumentsKey] = [];
              } else {
                this.modifyData[argumentsKey] = '';
              }

            }
          } else {
            return false;
          }
        });
      },
      dialogClose() {
        this.$refs.ruleForm.resetFields();
        this.addflag = false;
        // this.$emit("addclose",false)
      },
      arraySpanMethod({
                        row,
                        column,
                        rowIndex,
                        columnIndex,
                      }) {
        if (columnIndex === 0) {
          if (rowIndex % 2 === 0) {
            return {
              rowspan: 2,
              colspan: 1,
            };
          } else {
            return {
              rowspan: 0,
              colspan: 0,
            };
          }
        }
      },
      must(obj) {


        if (obj.columnIndex == 4) {
          return 'must';
        }
      },
      // inputScore(val){
      //   // this.total2 +=Number(val)
      //   console.log(val)
      // }

    },
  };
</script>


<style lang='scss' scoped>
  .consignor-monthly {
    /*width:100%;*/
    padding: 20px 15px 0 25px;
    height: 100%;
    /*overflow: auto;*/
    .nav {
      /*width:100%;*/
      display: flex;
      /*align-items: center;*/
      /*height:30px;*/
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
          font-weight: 500;
          color: #101010;
        }
      }
    }

    .content {
      .tableContainer {
        margin-bottom: 25px;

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
    }

    ::v-deep .detail {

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

      width: 100%;
      padding: 10px 0 20px 20px;

      .baseInfo {
        display: flex;
        flex-direction: column;

        &Title {
          display: flex;
          align-items: flex-end;

          p {
            font-weight: 700;
            font-size: 14px;
            color: rgba(249, 166, 6);
            margin-left: 10px;
          }
        }

        &Content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 20px 23px 0 23px;
          font-size: 14px;

          .center-f {
            display: flex;
          }

          .el-form-item {
            margin-bottom: 2px;

            .el-form-item__label {
              /*color: #060606;*/
              font-weight: 700;
            }
          }


        }
      }

      .operation {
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

        &Table {
          width: 100%;
          margin-top: 10px;
          padding-right: 20px;
        }

        .el-table th.must > .cell:before {
          content: '*';
          color: #ff1818;
        }
      }
    }

    ::v-deep .add {

      .el-form-item__label {
        font-weight: 700;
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

      width: 100%;

      .baseInfo {
        display: flex;
        flex-direction: column;

        &Content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 20px 23px 0 23px;
          font-size: 14px;

          .center-f {
            display: flex;
          }

          .yang {
            .el-form-item {
              .el-form-item__error {
                left: 40px;
              }

              margin-bottom: 15px;

              .el-form-item__label {
                width: 150px !important;
                /*color: #060606;*/
              }

              .el-input {
                width: 430px;
              }

              .el-textarea {
                width: 250px;

              }
            }

          }

          .el-table th.must > .cell:before {
            content: '*';
            color: #ff1818;
          }


        }

        &append {
          font-size: 17px;
          /*margin: 0 auto;*/
          color: #060606;
        }
      }

      .btnContainer {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 13px;
        margin-top: 20px;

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

    }

  }

</style>
