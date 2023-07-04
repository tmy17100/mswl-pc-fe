<template>
  <div>
    <el-dialog :title='dialogTitle' :visible.sync='dialogVisible' width='650px' center
               v-loading='dialogLoading' @close='dialogClose'>
      <el-form :model='companyData' label-width='110px' :rules='rules' ref='ruleForm' class='p20'>
        <el-form-item label='账号：' prop='account' v-if="dialogTitle !== '修改分公司'">
          <el-input
            :style="'width:100%'"
            v-model='companyData.account'
            placeholder='请输入分公司账号'
            autocomplete='off'
            size='small' />
        </el-form-item>
        <el-form-item label='密码：' prop='password' v-if="dialogTitle !== '修改分公司'">
          <el-input
            :style="'width:100%'"
            v-model='companyData.password'
            placeholder='请输入分公司密码'
            autocomplete='off'
            size='small'
            show-password
          />
        </el-form-item>
        <el-form-item label='公司全称：' prop='fullName'>
          <el-input
            :style="'width:100%'"
            v-model='companyData.fullName'
            placeholder='请输入分公司全称'
            autocomplete='off'
            size='small'
          />
        </el-form-item>
        <el-form-item label='关键词：' prop='keyword'>
          <el-input
            :style="'width:100%'"
            v-model='companyData.keyword'
            placeholder='请输入关键词'
            autocomplete='off'
            size='small'
          />
        </el-form-item>
        <el-form-item label='公司简称：' prop='referred'>
          <el-input
            :style="'width:100%'"
            v-model='companyData.referred'
            placeholder='请输入分公司简称'
            autocomplete='off'
            size='small'
          />
        </el-form-item>
        <el-form-item label='联系电话：' prop='tell'>
          <el-input
            :style="'width:100%'"
            v-model='companyData.tell'
            placeholder='请输入分公司联系电话'
            autocomplete='off'
            size='small'
          />
        </el-form-item>
        <el-form-item label='详细地址：' prop='address'>
          <div style='display: flex;cursor: pointer;align-items: center;'
               @click='mapVisible = true'>
            <el-input
              :disabled='true'
              style='width:90%;margin-right: 10px;'
              v-model='companyData.address'
              placeholder='点击选择分公司详细地址'
              autocomplete='off'
              size='small'
            />
            <i class='el-icon-location' />
          </div>
        </el-form-item>
        <el-form-item label='负责人姓名：' prop='name'>
          <el-input
            :style="'width:100%'"
            v-model='companyData.name'
            placeholder='请输入分公司负责人姓名'
            autocomplete='off'
            size='small'
          />
        </el-form-item>
        <el-form-item label='负责人电话：' prop='nameTell'>
          <el-input
            :style="'width:100%'"
            v-model='companyData.nameTell'
            placeholder='请输入分公司负责人电话'
            autocomplete='off'
            size='small'
          />
        </el-form-item>
        <div class='btnContainer'>
          <el-button size='medium' class='searchBtn' :loading='buttonLoading' @click='submit'>
            {{ dialogTitle === '新增分公司' ? '新增' : '修改' }}
          </el-button>
          <el-button size='medium' class='resetBtn' @click='dialogClose'>关闭</el-button>
        </div>
      </el-form>
    </el-dialog>


    <el-dialog title='详细地址' :visible.sync='mapVisible' width='650px' center close-on-click-modal>
      <web-map :useType="'select'" @close='mapClose' :address='companyData.address' />
    </el-dialog>
  </div>
</template>

<script>
  import WebMap from '@/components/map';
  import Popup from '@/components/popup';

  export default {
    name: 'branch-new',
    components: {
      WebMap,
      Popup,
    },
    data() {
      const validateTell = (rule, value, callback) => {
        if (value === '') {
          callback(new Error('请输入联系手机号'));
        } else if (!(/^[1][3,4,5,7,8,9][0-9]{9}$/).test(value)) {
          callback(new Error('请输入正确的手机号'));
        } else {
          callback();
        }
      };
      return {
        dialogTitle: '',
        dialogVisible: false,
        dialogLoading: false,
        buttonLoading: false,
        companyData: {},
        rules: {
          fullName: [
            {
              required: true,
              message: '请输入分公司全称',
              trigger: 'blur',
            },
          ],
          account: [
            {
              required: true,
              message: '请输入分公司账号',
              trigger: 'blur',
            },
          ],
          password: [
            {
              required: true,
              message: '请输入分公司密码',
              trigger: 'blur',
            },
          ],
          referred: [
            {
              required: true,
              message: '请输入分公司简称',
              trigger: 'blur',
            },
          ],
          keyword: [
            {
              required: true,
              message: '请输入关键词',
              trigger: 'blur',
            },
          ],
          tell: [
            {
              required: true,
              validator: validateTell,
              trigger: 'blur',
            },
          ],
          area: [
            {
              required: true,
              message: '请输入分公司所在区域',
              trigger: 'change',
            },
          ],
          address: [
            {
              required: true,
              message: '请输入分公司详细地址',
              trigger: 'blur',
            },
          ],
          name: [
            {
              required: true,
              message: '请输入分公司负责人姓名',
              trigger: 'blur',
            },
          ],
          nameTell: [
            {
              required: true,
              validator: validateTell,
              trigger: 'blur',
            },
          ],
        },
        mapVisible: false,
      };
    },
    methods: {
      dialogOpen(title, id) {
        this.dialogTitle = title;
        this.dialogVisible = true;
      },
      dialogClose() {
      },
      submit() {
      },
      mapClose(val, lngLat) {
        if (!val || !lngLat[0] || !lngLat[1]) {
          this.$message.error('获取地址失败');
          return;
        }
        this.companyData.address = val;
        this.companyData.coordinates = lngLat;
        this.mapVisible = false;
      },
    },
  };
</script>

<style scoped>

</style>
