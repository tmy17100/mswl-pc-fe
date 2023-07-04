<template>
  <div>
    <div class='baseInfo'>
      <div class='baseInfoContent'>
        <div class='baseInfoContentItem'>
          <span class='span1'>对账单编号：</span>
          <span>{{ infoData.settNo }}</span>
        </div>
        <div class='baseInfoContentItem'>
          <span class='span1'>标题：</span>
          <span>{{ infoData.title }}</span>
        </div>
        <div class='baseInfoContentItem'>
          <span class='span1'>委托商：</span>
          <span>{{ infoData.companyNameNew }}</span>
          <el-tooltip v-if='infoData.companyNameOld !== infoData.companyNameNew'
                      placement='bottom' effect='light'>
            <div slot='content'>
              <span style='color: #999;'>原委托商名称：{{ infoData.companyNameOld }}</span>
            </div>
            <i class='el-icon-warning'
               style='color: red;font-size: 18px;margin-right: 5px;' />
          </el-tooltip>
        </div>
        <div class='baseInfoContentItem'>
          <span class='span1'>结算方式：</span>
          <span>{{ infoData.settType === 1 ? '合同价' : '预结算价' }}</span>
        </div>
        <div class='baseInfoContentItem specialItem'>
          <div class='specialOne'>
            <span class='span1'>合计含税费用：</span>
            <span>
                    {{ (infoData.settType === 1 ? infoData.taxPrice : infoData.taxSettPrice) || 0 }}
                    元
                  </span>
            <el-tooltip placement='bottom' effect='light'>
              <div slot='content'>
                      <span style='color: #999;'>
                        结算费用
                        {{ (infoData.settType === 1 ? infoData.taxPrice : infoData.taxSettPrice) || 0
                        }}元
                        </span><br />
                <span style='color: #999;'>
                          其他结算费用
                          {{ (infoData.settType === 1 ? infoData.noTaxPrice : infoData.noTaxSettPrice) || 0
                  }}元
                      </span><br />
              </div>
              <i class='el-icon-warning'
                 style='color: red;font-size: 18px;margin-right: 5px;' />
            </el-tooltip>
          </div>
          <div>
            <span class='span1'>合计不含税费用：</span>
            <span>
                    {{ (infoData.settType === 1 ? infoData.noTaxPrice : infoData.noTaxSettPrice) || 0
              }}元
                  </span>
          </div>
        </div>
      </div>
    </div>
    <div class='operation' v-if='infoData.isDeduct === 1'>
      <div class='operationTitle'>
        <div class='line' />
        <span>抵扣对账单</span>
      </div>
      <div class='operationTable'>
        <el-table :data='infoData.table1' border>
          <el-table-column label='序号' align='center' type='index' />
          <el-table-column prop='operateType' label='对账单编号' align='center' />
          <el-table-column prop='operationName' label='抵扣费用' align='center' />
        </el-table>
      </div>
    </div>
    <div class='baseInfo' v-if='infoData.status === 1 || infoData.status === 2'>
      <div class='baseInfoTitle'>
        <div class='line' />
        <span>审核信息</span>
      </div>
      <div>
        <steps :step-data='stepData' :step-state='stepState' />
      </div>
    </div>
    <div class='operation'>
      <div class='operationTitle'>
        <div class='line' />
        <span>操作记录</span>
      </div>
      <div class='operationTable'>
        <el-table :data='operationData' border>
          <el-table-column label='操作时间' align='center' width='160px'>
            <div slot-scope='scope'>{{ getTime(scope.row.createTime) }}</div>
          </el-table-column>
          <el-table-column prop='operateType' label='操作类型' align='center' />
          <el-table-column prop='operationName' label='操作人' align='center' />
          <el-table-column prop='remark' label='备注' align='center' />
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
  import { formatDateTime } from '@/config/mUtils';

  export default {
    name: 'basicInformation',
    props: {
      infoData: {
        type: Object,
        default: () => {
          return {};
        },
      },
      stepData: {
        type: Array,
        default: () => {
          return [];
        },
      },
      operationData: {
        type: Array,
        default: () => {
          return [];
        },
      },
    },
    methods: {
      stepState(state) {
        switch (state) {
          case '':
            return 'wait';
          case 'success':
            return 'success';
          case 'failure':
            return 'error';
        }
      },
      getTime(time) {
        return formatDateTime(time, 'yyyy年mm月dd日 hh:ii:ss');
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
