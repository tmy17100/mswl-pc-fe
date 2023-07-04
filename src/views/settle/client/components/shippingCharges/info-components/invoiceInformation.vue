<template>
  <div class='baseInfo'>
    <div class='baseInfoContent' style='padding: 0'>
      <div class='baseInfoContentItem'>
        <span class='span1'>是否抵扣开票：</span>
        <span>{{ infoData.time2 }}</span>
      </div>
      <div class='baseInfoContentItem'>
        <span class='span1'>抵扣开票费用编号：</span>
        <span>{{ infoData.time2 }}</span>
      </div>
      <div class='baseInfoContentItem specialItem'>
        <div class='specialOne'>
          <span class='span1'>原开票金额：</span>
          <span>{{ infoData.customerNatureName }}</span>
        </div>
        <div>
          <span class='span1'>抵扣金额：</span>
          <span>{{ infoData.customerScaleName }}</span>
        </div>
      </div>
    </div>
    <div class='operationTable' style='margin-top:0'>
      <el-table
        :data='informationTable'
        border
        script
      >
        <el-table-column label='序号' align='center' type='index' />
        <el-table-column prop='type' label='发票号码' align='center' />
        <el-table-column prop='remark2' label='发票金额' align='center' />
        <el-table-column prop='batch' label='发票日期' align='center' />
        <el-table-column prop='rate' label='发票类型' align='center' />
        <el-table-column prop='price' label='发票税率' align='center' />
        <el-table-column prop='price2' label='核销期限' align='center' />
        <el-table-column prop='remark' label='创建日期' align='center' />
      </el-table>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'invoiceInformation',
    props: {
      infoData: {
        type: Object,
        default: () => {
          return {};
        },
      },
    },
    data() {
      return {
        informationTable: [],
      };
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
</style>
