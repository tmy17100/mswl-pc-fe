<template>
  <div class='massLoss-list' v-loading='refreshLoading'>
    <div class='nav'>
      <el-form :model='searchForm' label-width='60px' :inline='true'
               class='demo-form-inline flex1'>
        <el-form-item label='年份：'>
          <el-date-picker v-model='searchForm.years' size='mini' style='width:150px'
                          value-format='yyyyMM' type='year' placeholder='开始日期' />
        </el-form-item>
        <el-form-item>
          <el-button size='small' class='searchBtn' @click='searchBtn'>查询</el-button>
          <el-button size='small' class='resetBtn' @click='resetBtn'>重置</el-button>
          <el-button size='small' class='searchBtn' @click='dataRefresh'>数据刷新</el-button>
        </el-form-item>
      </el-form>
    </div>
    <el-row>
      <el-col :span='24' style='text-align: end;font-size: 14px!important;' class='exportButton'>
        <span @click='exportData'>导出数据</span>
      </el-col>
    </el-row>
    <div class='content'>
      <div class='tableContainer'>
        <el-table
          ref='registerTable'
          row-key='id'
          v-loading='tableLoading'
          :data='tableData'
          style='width: 100%'
          :max-height='tableMaxHeight'
          border
          :header-cell-style='headerCellStyle'
          :span-method='objectSpanMethod'
        >

          <el-table-column prop='rows' label='数据版本' align='center' min-width='100px' />
          <el-table-column prop='stage' label='阶段' align='center' min-width='220' />
          <el-table-column prop='years' label='时间' align='center' min-width='100px' />
          <el-table-column prop='line' label='物流路线' align='center' min-width='140' />
          <el-table-column prop='transport' label='转运情况' align='center' min-width='180' />
          <el-table-column prop='course' label='上下水' align='center' min-width='100px' />
          <el-table-column prop='brand' label='品牌' align='center' min-width='100px' />
          <el-table-column prop='num' label='数量' align='center' min-width='100px' />
          <el-table-column prop='frameNumber' label='车架号' align='center' min-width='100px' />
          <el-table-column prop='totalIncome' label='收入合计' align='center' min-width='100px' />
          <el-table-column prop='totalexpenses' label='支出合计' align='center' min-width='100px' />
          <el-table-column label='收入' align='center'>
            <template v-for='(item, index) in incomeSegment'>
              <el-table-column :prop='`incomeTransport${index+1}`' :label='`运段${index+1}（航线）`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`incomeWay${index+1}`' :label='`运段${index+1}运输方式`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`incomeCost${index+1}`' :label='`运段${index+1}收入1（运费）`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`load1Unload${index+1}`' :label='`运段${index+1}收入2（装卸费）`'
                               align='center' min-width='100px' />
            </template>
          </el-table-column>
          <el-table-column label='支出' align='center'>
            <template v-for='(item, index) in expenseSegment'>
              <el-table-column :prop='`payTransport${index+1}`' :label='`运段${index+1}（航线）`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`payWay${index+1}`' :label='`运段${index+1}运输方式`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`payCost${index+1}`' :label='`运段${index+1}运费`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`shippingFee${index+1}`' :label='`运段${index+1}装船费`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`unloadingFee${index+1}`' :label='`运段${index+1}卸船费`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`lighterageFee${index+1}`' :label='`运段${index+1}过驳费`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`transshipmentFee${index+1}`' :label='`运段${index+1}转船费`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`storageFee${index+1}`' :label='`运段${index+1}堆存费`'
                               align='center' min-width='100px' />
              <el-table-column :prop='`collectionFee${index+1}`' :label='`运段${index+1}提车费`'
                               align='center' min-width='100px' />
            </template>
          </el-table-column>
          <el-table-column label='毛利' align='center'>
            <div v-for='(item, index) in modeOfTransport'>
              <el-table-column :prop='`way${index+1}`' :label='`运输方式${index+1}`'
                               align='center' min-width='100px' />
            </div>
            <el-table-column prop='grossProfit' label='毛利合计' align='center' min-width='100px' />
          </el-table-column>
        </el-table>
      </div>
      <div class='paginationContainer'>
        <el-pagination
          background
          :page-sizes='[400, 800, 1200]'
          layout='total, sizes, prev, pager, next, jumper'
          :total='total'
          @size-change='contractSizeChange'
          @current-change='contractCurrentChange'
          :current-page.sync='searchForm.page'
          :page-size='searchForm.rows'
        />
      </div>
    </div>
  </div>
</template>

<script>
  import { dataRefresh, differenceAnalysisPage } from '@/service/financial';
  import { getSessionStore } from '@/config/mUtils';
  import { baseUrl } from '@/config/env';

  export default {
    name: 'dataDifferenceAnalysis',
    data() {
      return {
        refreshLoading: false,
        modeOfTransport: 1,
        incomeSegment: 1,
        expenseSegment: 1,
        searchForm: {
          years: '',
          rows: 400,
          page: 1,
        },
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
        windowHeight: 0,
        tableMaxHeight: 650,
      };
    },
    watch: {
      windowHeight() {
        this.getResolution(true);
      },
    },
    mounted() {
      this.getDefaultDate();
      this.defaultSearchForm = JSON.parse(JSON.stringify(this.searchForm));
      this.searchBtn();
      this.getResolution();
    },
    methods: {
      getResolution(flag) {
        if (flag) {
          this.windowHeight === 1080 ? this.tableMaxHeight = 650 : this.tableMaxHeight = 380;
          this.$forceUpdate();
          return;
        }
        this.windowHeight = window.screen.height;
      },
      getDefaultDate() {
        const date = new Date();
        this.searchForm.years = date.getFullYear()
          .toString();
      },
      // 导出数据
      exportData() {
        let token = getSessionStore('token');
        window.location.href = `${baseUrl}/platform/difference/analysis/export?access_token=${token}&year=${this.searchForm.year}`;
      },
      // 查询
      searchBtn() {
        if (this.searchForm.years === null) return this.$message.warning('请选择年份后查询');
        this.searchForm.page = 1;
        this.getTableData();
      },
      // 查询
      async dataRefresh() {
        if (this.searchForm.years === null) return this.$message.warning('请选择年份后刷新数据');
        this.refreshLoading = true;
        const {
          status,
          message,
        } = await dataRefresh({ years: this.searchForm.years });
        this.refreshLoading = false;
        if (status !== 0) return this.$message.warning(message);
        this.$message.success(message);
      },
      // 重置
      resetBtn() {
        this.searchForm = JSON.parse(JSON.stringify(this.defaultSearchForm));
      },
      // 获取表格数据
      async getTableData() {
        this.tableLoading = true;
        const {
          status,
          message,
          data,
        } = await differenceAnalysisPage(this.searchForm);
        this.tableLoading = false;
        if (status !== 0) return this.$message.warning(message);
        this.modeOfTransport = data.modeOfTransport || 1;
        this.incomeSegment = data.incomeNum;
        this.expenseSegment = data.payNum;
        this.$nextTick(async () => {
          await this.$forceUpdate();
          this.tableData = data.totaData;
          this.total = data.total;
        });
      },
      // 合并相同列
      objectSpanMethod({
                         row,
                         column,
                         rowIndex,
                         columnIndex,
                       }) {
        // data ：需要修改的列数和列的属性 第一列从0开始
        const data = [
          {
            columnIndex: 0,
            value: 'rows',
          },
        ];
        for (let index = 0; index < data.length; index++) {
          if (columnIndex === data[index].columnIndex) {
            const _row = this.filterData(this.tableData, data[index].value)[rowIndex];
            const _col = _row > 0 ? 1 : 0;
            return {
              rowspan: _row,
              colspan: _col,
            };
          }
        }
      },
      // 根据是否有相同数据返回一个如[2,0,3,0,0]格式的数组(公共的)
      filterData(arr, value) {
        let spanOneArr = [];
        let concatOne = 0;
        arr.forEach((item, index) => {
          if (index === 0) {
            spanOneArr.push(1);
          } else {
            // name 修改
            if (item[value] === arr[index - 1][value]) {
              spanOneArr[concatOne] += 1;
              spanOneArr.push(0);
            } else {
              spanOneArr.push(1);
              concatOne = index;
            }
          }
        });
        return spanOneArr;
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
</style>
