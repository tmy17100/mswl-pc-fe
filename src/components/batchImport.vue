<template>
  <el-upload
    ref='upload'
    class='upload-demo'
    :action='uploadUrlNew'
    :auto-upload='true'
    :show-file-list='false'
    :data='uploadData'
    :on-success='planOnSuccess'
    :before-upload='beforeUpload'
  >
    <el-button v-if='isButton' type='primary' :size='buttonSize'>{{ uploadText }}</el-button>
    <i v-else class='el-icon-upload el-icon--right'
       style=' color: rgba(51, 136, 255, 1);'>{{ uploadText }}</i>
  </el-upload>
</template>

<script>
  import { getImport } from '@/service/getIP';

  export default {
    name: 'batchImport',
    props: {
      //  导入地址
      uploadUrl: {
        type: String,
        default: '',
      },
      uploadText: {
        type: String,
        default: '批量导入',
      },
      isButton: {
        type: Boolean,
        default: false,
      },
      buttonSize: {
        type: String,
        default: 'mini',
      },
      type: {
        type: Number,
        default: 0,
      },
    },
    data() {
      return {
        uploadData: {
          mFile: '',//文件名
        },
        uploadUrlNew: getImport(this.uploadUrl),
        loading: false
      };
    },
    methods: {
      /**
       *导入 成功函数
       * @param res 上传成功回调
       */
      planOnSuccess(res) {
        this.$emit('triggerLoading');
        this.$alert(res.message || '导入成功', '提示', {
          confirmButtonText: '关闭',
          callback: async () => {
            this.$emit('importSuccess', res.data || res);
          },
        });
      },
      beforeUpload(file) {
        // console.log(file)
        if (file.name.split('.')[1] === 'xls' || file.name.split('.')[1] === 'xlsx') {
          this.$emit('triggerLoading');
          this.uploadData.mFile = file.name;
          if (this.type) this.uploadData.type = this.type;
        } else {
          this.$message.error('请选择excel文件导入！！！');
          return false;
        }
      },
    },
  };
</script>

<style lang='scss' scoped>
  .upload-demo {
    padding-right: 10px;
  }
  .overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
  }

  .spinner {
    border: 6px solid #f3f3f3;
    border-top: 6px solid #3498db;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    animation: spin 2s linear infinite;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
</style>
