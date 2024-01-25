<template>
  <el-dialog title="详情" :visible.sync="detailDialogVisible" width="723px" center>
    <div class="detail">
      <div class="baseInfo">
        <el-form v-loading='formLoading' :model="detailData" label-position="left">
          <el-row>
            <el-col :span="12">
              <el-form-item label="委托商:">
                <span>{{ detailData.consignorName }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="供应商类型:">
                <span>{{ detailData.type | getType }}</span>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="供应商:">
                <span>{{ detailData.supplierName }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="品牌:">
                <span>{{ detailData.brandNames }}</span>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="交单类型:">
                <span>{{ detailData.typeDocuments| getTypeDocuments }}</span>
              </el-form-item>
            </el-col>
          </el-row>
<!--          <el-row>-->
<!--            <el-col :span="12">-->
<!--              <el-form-item label="开始日期:">-->
<!--                <span>{{ detailData.startDate }}</span>-->
<!--              </el-form-item>-->
<!--            </el-col>-->
<!--            <el-col :span="12">-->
<!--              <el-form-item label="结束日期:">-->
<!--                <span>{{ detailData.endDate }}</span>-->
<!--              </el-form-item>-->
<!--            </el-col>-->
<!--          </el-row>-->
        </el-form>
      </div>
      <div class='flex-center-center mt10 '>
        <el-button size='medium' class='searchBtn' @click='dialogClose'>确认</el-button>
        <el-button size='medium' class='resetBtn' @click='dialogClose'>关闭</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>
import {
  detailDocuments,
  detailRevenue,
  portWarehouseSupplierPriceSettingDetail
} from "@/service/warehouse";
import {getContractInfo} from "@/service/financial";

export default {
  data(){
    return{
      detailDialogVisible: false,
      detailData: {},
      formLoading: false,
    }
  },
  mounted() {
    this.defaultForm = JSON.parse(JSON.stringify(this.detailData));
  },
  filters:{
    getType(val) {
      switch (val) {
        case 0:
          return '公路';
        case 1:
          return '水路';
        case 2:
          return '港口及其它';
      }
    },
    getTypeDocuments(val) {
      switch (val) {
        case 0:
          return '纸质交单';
        case 1:
          return '末端公路交单';
      }
    },
  },
  methods: {
    init(id) {
      this.detailDialogVisible = true;
      this.detailData = JSON.parse(JSON.stringify(this.defaultForm));
      this.getDetails(id);
    },
    dialogClose(){
      this.detailDialogVisible = false;
      this.detailData = JSON.parse(JSON.stringify(this.defaultForm));
    },
    async getDetails(id) {
      this.formLoading = true;
      const {
        status,
        message,
        data,
      } = await detailDocuments(id);
      this.formLoading = false;
      if (status !== null) return this.$message.warning(message);
      this.detailData = data;
    },
  }
}
</script>


<style scoped lang="scss">

</style>
