<template>
  <el-dialog :title='dialogTitle' :visible.sync='dialogVisible' :close-on-click-modal='false'
             @close='dialogClose' width='600px'>
    <el-form :model='form' label-width='100px' label-position='right' :rules='rules'
             ref='ruleForm' class='settlement-form mt20'>
      <el-form-item label='业务编号：' prop='ywbh'>
        <el-input v-model='form.ywbh' size='mini' placeholder='请输入业务编号' />
      </el-form-item>
      <el-form-item label='时间：' prop='sj'>
        <el-date-picker v-model='form.sj' size='mini'
                        value-format='yyyy-MM-dd' type='date' placeholder='请选择时间' />
      </el-form-item>
      <el-form-item label='业务单位：' prop='ywdw'>
        <el-select v-model='form.ywdw' filterable size='mini' placeholder='请选择业务单位'>
          <el-option v-for='item in ywdwOptions' :key='item.label' :label='item.label'
                     :value='item.value' />
        </el-select>
      </el-form-item>
      <el-form-item label='业务板块：' prop='ywbk'>
        <el-select v-model='form.ywbk' filterable size='mini' placeholder='请选择业务板块'>
          <el-option v-for='item in ywbkOptions' :key='item.label' :label='item.label'
                     :value='item.value' />
        </el-select>
      </el-form-item>
      <el-form-item label='联运类型：' prop='lylx'>
        <el-select v-model='form.lylx' filterable size='mini' placeholder='请选择联运类型'>
          <el-option v-for='item in lylxOptions' :key='item.label' :label='item.label'
                     :value='item.value' />
        </el-select>
      </el-form-item>
      <el-form-item label='民生运段：' prop='msyd'>
        <el-input v-model='form.msyd' size='mini' placeholder='请输入民生运段' />
      </el-form-item>
      <div class='flex-center-center mt10 mb20'>
        <el-button size='medium' class='searchBtn' :loading='submitLoading' @click='submit'> 确认
        </el-button>
        <el-button size='medium' class='resetBtn' @click='dialogClose'>关闭</el-button>
      </div>
    </el-form>
  </el-dialog>
</template>

<script>
  import { updateShipTracking } from '@/service/financial';

  export default {
    name: 'yearForm',
    data() {
      return {
        dialogTitle: '新增',
        dialogVisible: false,
        defaultForm: {},
        form: {
          ywbh: '',
          sj: '',
          ywdw: '',
          ywbk: '',
          lylx: '',
          msyd: '',
        },
        rules: {
          ywbh: [
            {
              required: true,
              message: '请输入业务编号',
              trigger: 'blur',
            },
          ],
          sj: [
            {
              required: true,
              message: '请选择时间',
              trigger: 'blur',
            },
          ],
          ywdw: [
            {
              required: true,
              message: '请选择业务单位',
              trigger: 'blur',
            },
          ],
          ywbk: [
            {
              required: true,
              message: '请选择业务板块',
              trigger: 'blur',
            },
          ],
          lylx: [
            {
              required: true,
              message: '请选择联运类型',
              trigger: 'blur',
            },
          ],
          msyd: [
            {
              required: true,
              message: '请输入民生运段',
              trigger: 'blur',
            },
          ],
        },
        submitLoading: false,
        ywdwOptions: [],
        ywbkOptions: [],
        lylxOptions: [],
      };
    },
    mounted() {
      this.defaultForm = JSON.parse(JSON.stringify(this.form));
    },
    methods: {
      dialogOpen(id) {
        this.form = JSON.parse(JSON.stringify(this.defaultForm));
        this.form.id = id;
        this.dialogVisible = true;
      },
      dialogClose() {
        this.dialogVisible = false;
      },
      submit() {
        this.$refs.ruleForm.validate(async (valid) => {
          if (valid) {
            const {
              status,
              message,
            } = await updateShipTracking(this.form);
            if (status !== 0) return this.$message.warning(message);
            this.$message.success(message);
            this.$emit('searchBtn');
            this.dialogClose();
          }
        });
      },
    },
  };
</script>

<style lang='scss' scoped>
  .settlement-form {
    width: 80%;
    margin: 0 auto;
  }

  .el-date-editor.el-input, .el-select--mini {
    width: 100%;
  }
</style>
