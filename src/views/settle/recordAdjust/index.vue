<template>
  <div class='massLoss-list'>
    <div class='nav'>
      <el-form :model='searchForm' label-width='110px' :inline='true'
               class='demo-form-inline flex1'>
        <el-form-item label='对账单标题：'>
          <el-input v-model='searchForm.title' size='mini'
                    placeholder='请输入委托商名称' />
        </el-form-item>
        <el-form-item label='运单编号：'>
          <el-input v-model='searchForm.waybillNo' size='mini' placeholder='请输入批次号' />
        </el-form-item>
        <el-form-item label='车架号：'>
          <el-input v-model='searchForm.frameNumber' size='mini' placeholder='请输入运单编号' />
        </el-form-item>
        <el-form-item>
          <el-button size='small' class='searchBtn' @click='searchBtn'>查询</el-button>
          <el-button size='small' class='resetBtn' @click='resetBtn'>重置</el-button>
          <el-button size='small' type='primary' @click='recordAdjust'>对账调整</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class='content'>
      <div class='tableContainer'>
        <el-table
          ref='multipleTable'
          v-loading='tableLoading'
          :data='tableData'
          style='width: 100%'
          border
          :header-cell-style='headerCellStyle'
          @select='handleSelectionChange'
          @select-all='handleSelectionChange'
          :row-key='(row)=>{ return row.id}'
          :row-style="rowStyle"
        >
          <el-table-column type='selection' align='center' min-width='80px'
                           :selectable='(row)=>{ return !row.taxAdjustPrice }' />
          <el-table-column prop='typeStr' label='结算类型' align='center' min-width='180px' />
          <el-table-column prop='title' label='对账单标题' align='center' min-width='150px' />
          <el-table-column prop='companyName' label='公司名称' align='center' min-width='220px' />
          <el-table-column prop='batchNumber' label='批次号' align='center' min-width='180px' />
          <el-table-column prop='waybillNo' label='运单编号' align='center' min-width='140px' />
          <el-table-column prop='frameNumber' label='车架号' align='center' min-width='200px' />
          <el-table-column prop='workType' label='运输方式/作业类型' align='center' min-width='140px' />
          <el-table-column prop='taxRate' label='税率' align='center' min-width='120px' />
          <el-table-column prop='taxPrice' label='含税费用' align='center' min-width='120px' />
          <el-table-column prop='status' label='开票状态' align='center' min-width='120px' />
          <el-table-column prop='taxAdjustRate' label='对账调整税率' align='center' min-width='120px' />
          <el-table-column prop='taxAdjustPrice' label='对账调整含税费用' align='center'
                           min-width='140px' />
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
          :current-page.sync='searchForm.page'
          :page-size='searchForm.rows'
        />
      </div>
    </div>

    <record-adjust-form ref='recordAdjustFormRef' @searchBtn='searchBtn' />
  </div>
</template>

<script>
  import RecordAdjustForm
    from './components/recordAdjustForm';
  import { getAdjustPageList } from '@/service/financial';

  export default {
    name: 'supplierSpecialPrice',
    components: { RecordAdjustForm },
    data() {
      return {
        searchForm: {
          title: '',
          waybillNo: '',
          frameNumber: '',
          page: 1,
          rows: 10,
        },
        planDate: [],
        defaultSearchForm: {},
        tableLoading: false,
        tableData: [],
        headerCellStyle: {
          'color': '#3B3B3B',
          'font-size': '13px',
          'height': '48px',
          'background': '#E8E8E8',
        },
        total: 0,
        selectTable: [],
      };
    },
    mounted() {
      this.defaultSearchForm = JSON.parse(JSON.stringify(this.searchForm));
     // this.searchBtn();
    },
    methods: {
      // 对账调整
      recordAdjust() {
        if (this.selectTable.length === 0) return this.$message.warning('请选择数据后添加结算！');
        this.$refs.recordAdjustFormRef.dialogOpen(this.selectTable);
      },
      // 查询
      searchBtn() {
        this.searchForm.page = 1;
        this.getTableData();
      },
      // 重置
      resetBtn() {
        this.searchForm = JSON.parse(JSON.stringify(this.defaultSearchForm));
      },
      // 获取表格数据
      async getTableData() {
        this.tableLoading = true;
        const data = await getAdjustPageList(this.searchForm);
        this.tableLoading = false;
        this.tableData = data.data.records;
        this.total = data.data.total;
      },
      contractSizeChange(row) {
        this.searchForm.rows = row;
        this.searchForm.page = 1;
        this.getTableData();
      },
      contractCurrentChange(page) {
        this.searchForm.page = page;
        this.getTableData();
      },
      rowStyle({ row }) {
        return this.selectTable.includes(row) ? { background: 'rgb(197 226 255)' } : {};
      },
      handleSelectionChange(val) {
        this.selectTable = val;
        let type = '',
          accountId = '';
        if (val.length > 0) {
          const array = val.filter((item, index) => {
            if (index === 0) {
              type = item.type;
              accountId = item.accountId;
            }
            return type !== item.type || accountId !== item.accountId;
          });
          this.selectTable = val.filter(item => type === item.type && accountId === item.accountId);
          array.forEach((value) => {
            // 只有使用表格原数据，才会生效   从表格原数据中赛选
            this.$message.warning('只能选择结算类型和对账单标题相等的数据！');
            this.$refs.multipleTable.toggleRowSelection(this.tableData.find(item => value.id === item.id), false);
          });
        }
      },
    },
  };
</script>


<style lang='scss' scoped>
  .massLoss-list {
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

    ::v-deep .detail {
      .el-form-item {
        margin-bottom: 2px;

        .el-form-item__label {
          /*color: #060606;*/
          font-weight: 700;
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

        &Content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 20px 23px 0 23px;
          font-size: 14px;

        }

        &Table {
          width: 100%;
          margin-top: 10px;
          padding-right: 20px;
        }
      }
    }


    ::v-deep .add {
      .el-form-item__label {
        font-weight: 700;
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

              margin-bottom: 5px;

              .el-form-item__label {
                // width: 150px !important;
                /*color: #060606;*/
              }

            }

          }

          .repair {
            .el-input {
              width: 80%;
            }

            .el-form-item {
              .el-form-item__error {
                /*left: 41px;*/
                padding-top: 0px;
              }

              margin-bottom: 7px;

              .el-form-item__label {
                /*width: 155px  !important;*/
                /*color: #060606;*/
              }
            }

            .el-upload-list__item {
              width: 100px;
              height: 100px;
            }

            .el-upload--picture-card {
              width: 100px;
              height: 100px;
              line-height: 100px;
            }

            /*display: none;*/
            .imgUp {
              display: flex;
              flex-direction: column;

              .imgLength {
                display: flex;
                align-items: center;
                width: 100%;

                span {
                  margin-left: auto;
                  color: rgb(183, 183, 183);
                  font-size: 16px;
                }
              }
            }
          }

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

      .el-form--inline .el-form-item {
        margin-bottom: 5px;
      }

    }

  }

  .tableContainer {
    margin: 10px 0 30px 0;
  }
</style>
