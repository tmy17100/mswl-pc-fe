<template>
  <el-dialog title='详情' :visible.sync='detailDialogVisible' width='900px' center>
    <div class='detail' v-loading='detailLoading'>
      <div class='baseInfo'>
        <div class='baseInfoTitle'>
          <div class='line' />
          <span>基础信息</span>
        </div>
        <div class='baseInfoContent'>
          <el-form :model='detailData' label-position='left'>
            <el-row :gutter='10'>
              <el-col :span='12'>
                <el-form-item label='油价编号:'>
                  <span>{{ detailData.number }}</span>
                </el-form-item>
              </el-col>
              <el-col :span='12'>
                <el-form-item label='对账单标题:'>
                  <span>{{ detailData.reconciliationTitle }}</span>
                </el-form-item>
              </el-col>
              <el-col :span='12'>
                <el-form-item label='标题:'>
                  <span>{{ detailData.title }}</span>
                </el-form-item>
              </el-col>
              <el-col :span='12'>
                <el-form-item label='公司类型:'>
                  <span>{{ detailData.companyType|getCompanyType }}</span>
                </el-form-item>
              </el-col>
              <el-col :span='12'>
                <el-form-item label='公司名称:'>
                  <span>{{ detailData.companyName }}</span>
                </el-form-item>
              </el-col>
              <el-col :span='12'>
                <el-form-item label='合计油价:'>
                  <span>{{ detailData.oilPrice }}</span>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
        <div class='operation'>
          <div class='operationTitle'>
            <div class='line' />
            <span>操作记录</span>
          </div>
          <div class='baseInfoTable mt10'>
            <el-table :data='detailData.operateRecordList' border max-height='300'>
              <el-table-column prop='createTime' label='操作时间' align='center' width='160px' />
              <el-table-column prop='operateType' label='操作类型' align='center' />
              <el-table-column prop='operationName' label='操作人' align='center' />
              <el-table-column prop='remark' label='备注' align='center' />
            </el-table>
          </div>
        </div>
      </div>

    </div>

  </el-dialog>
</template>
<script>
import {getDetail} from "@/service/contract";
import {getPageId} from "@/service/DevOps";

export default {
  data(){
    return{
      detailDialogVisible: false,
      detailLoading: false,
      detailData: {
        title: '',
        number: '',
        companyName: '',
        companyType: '',
        reconciliationTitle: '',
        oilPrice: ''
      }
    }
  },
  filters:{
    getCompanyType(val) {
      switch (val) {
        case 0:
          return '委托商';
        case 1:
          return '供应商';
      }
    },
  },
  methods: {
    dialogOpen(id) {
      this.detailDialogVisible = true;
      this.getPageId(id)
    },
    async getPageId(id) {
      const {
        status,
        message,
        data,
      } = await getDetail({
        id,
      });
      if (status !== 0) return this.$message.warning(message);
      this.detailData = data;
      this.total = data.total;
    },
  }
}
</script>

<style scoped lang="scss">

</style>
