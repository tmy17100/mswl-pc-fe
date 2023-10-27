<template>
  <el-dialog title='修改' :visible.sync='detailDialogVisible' width='900px' center @close="dialogClose">
    <div class='detail' >
      <el-form :model='changeData' label-position='left'>
        <el-form-item label='标题:'>
          <el-input v-model='changeData.title' size='mini' placeholder='请输入标题' />
        </el-form-item>
        <el-form-item label='编号:'>
          <el-input v-model='changeData.number' size='mini' placeholder='请输入编号' />
        </el-form-item>
        <el-form-item>
          <el-button size='small' class='searchBtn' @click='submit'>确认</el-button>
          <el-button size='small' class='resetBtn' @click='dialogClose'>取消</el-button>
        </el-form-item>
      </el-form>
    </div>
  </el-dialog>
</template>
<script>
import { oilEdit} from "@/service/contract";

export default {
  data(){
    return{
      detailDialogVisible: false,
      detailLoading: false,
      changeData: {
        title: '',
        number: ''
      }
    }
  },
  mounted() {
    this.defaultChangeData = JSON.parse(JSON.stringify(this.changeData))
  },
  methods: {
    async dialogOpen(id) {
      this.detailDialogVisible = true;
      this.changeData.id = id
    },
    async submit() {
      const {
        status,
        message,
      } = await oilEdit(this.changeData);
      if (status !== 0) return this.$message.warning(message);
      this.$message.success(message);
      this.$emit('success')
      this.dialogClose()
    },
    dialogClose(){
      this.detailDialogVisible = false
      this.changeData = JSON.parse(JSON.stringify(this.defaultChangeData))
    }
  }
}
</script>

<style scoped lang="scss">

</style>
