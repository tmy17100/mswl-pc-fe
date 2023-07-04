<template>
  <el-dialog title='详情分公司' :visible.sync='dialogVisible' width='650px' center
             v-loading='dialogLoading' @close='dialogClose'>
    <div class='detail'>
      <div class='baseInfo'>
        <div class='baseInfoTitle'>
          <div class='line' />
          <span>基础信息</span>
          <p :style="`color:${detailData.status?'rgba(51, 136, 255, 1)':'#f78989'}`">
            {{ statusFormat(detailData.status) }}</p>
        </div>
        <div class='baseInfoContent'>
          <div class='baseInfoContentItem'>
            <span class='span1'>公司全称：</span>
            <span>{{ detailData.fullName }}</span>
          </div>
          <div class='baseInfoContentItem'>
            <span class='span1'>关键词：</span>
            <span>{{ detailData.keyword }}</span>
          </div>
          <div class='baseInfoContentItem'>
            <span class='span1'>公司简称：</span>
            <span>{{ detailData.simpleName }}</span>
          </div>
          <div class='baseInfoContentItem specialItem'>
            <div class='specialOne'>
              <span class='span1'>公司电话：</span>
              <span>{{ detailData.phone }}</span>
            </div>
            <div>
              <span class='span1'>公司邮箱：</span>
              <span>{{ detailData.mailbox }}</span>
            </div>
          </div>
          <div class='baseInfoContentItem'>
            <span class='span1'>详细地址：</span>
            <span>{{ detailData.addressDetail }}</span>
          </div>
          <div class='baseInfoContentItem specialItem'>
            <div class='specialOne'>
              <span class='span1'>负责人姓名：</span>
              <span>{{ detailData.leader }}</span>
            </div>
            <div>
              <span class='span1'>负责人电话：</span>
              <span>{{ detailData.leaderPhone }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class='operation'>
        <div class='operationTitle'>
          <div class='line' />
          <span>操作信息</span>
        </div>
        <div class='operationTable'>
          <el-table :data='detailData.operateRecordList' border>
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
  </el-dialog>
</template>

<script>
  import { companyDetail } from '@/service/basicfile';

  export default {
    name: 'branch-info',
    data() {
      return {
        dialogVisible: false,
        dialogLoading: false,
        detailData: {},
      };
    },
    methods: {
      statusFormat(val) {
        switch (val) {
          case 1:
            return '启用中';
          case 0:
            return '禁用中';
        }
      },
      async dialogOpen(id) {
        this.dialogVisible = true;
        this.dialogLoading = true;
        const res = await companyDetail(id);
        this.dialogLoading = false;
        if (res.status !== 0) return this.$message.warning(res.message);
        this.detailData = res.data;
      },
      dialogClose() {
        this.dialogVisible = false;
      },
    },
  };
</script>

<style scoped></style>
