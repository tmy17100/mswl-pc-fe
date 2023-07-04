<template>
  <div class='DevOps'>
    <div class='mb20'>
      <h3>水路运输计划</h3>
      <el-divider />
      <el-button type='primary' size='medium' class='ml10' @click='btnClick("voyageNumber")'>
        开放航次
      </el-button>
    </div>
    <div class='mb20'>
      <h3>月度考核维护</h3>
      <el-divider />
      <el-button type='primary' size='medium' class='ml10' @click='btnClick("assignSuppliers")'>
        分配供应商
      </el-button>
      <el-button type='primary' size='medium' class='ml10' @click='btnClick("assignBrand")'>
        分配品牌
      </el-button>
    </div>
    <div class='mb20'>
      <h3>手持机维护</h3>
      <el-divider />
      <el-button type='primary' size='medium' class='ml10' @click='btnClick("uploadPackage")'>
        上传手持机安装包
      </el-button>
      <el-button type='primary' size='medium' class='ml10' @click='btnClick("uploadPackageAPPRef")'>
        上传APP安装包
      </el-button>
    </div>
    <div class='mb20'>
      <h3>大屏维护</h3>
      <el-divider />
      <el-button type='primary' size='medium' class='ml10'
                 @click='btnClick("largeScreenMaintenance")'>
        大屏维护
      </el-button>
    </div>

    <!-- 水路运输计划 START -->
    <!-- 开放航次 -->
    <voyage-number ref='voyageNumberRef' />
    <!-- 水路运输计划 END -->

    <!-- 月度考核维护 START -->
    <!-- 分配供应商 -->
    <assign-suppliers ref='assignSuppliersRef' />
    <!-- 分配供应商 -->
    <assign-brand ref='assignBrandRef' />
    <!-- 月度考核维护 END -->

    <!-- 手持机维护 START -->
    <!-- 上传手持机安装包 -->
    <upload-package ref='uploadPackageRef' upload-type="1" />
    <!-- 上传app安装包 -->
    <UploadPackageAPP ref='uploadPackageAPPRef' upload-type="2"/>
    <!-- 手持机维护 END -->

    <!-- 大屏维护 START -->
    <!-- 大屏维护 -->
    <large-screen-maintenance ref='largeScreenMaintenanceRef' />
    <!-- 大屏维护 END -->
  </div>
</template>

<script>
  import VoyageNumber from '@/views/DevOps/voyage-number/index';
  import AssignSuppliers from '@/views/DevOps/assign-suppliers/index';
  import AssignBrand from '@/views/DevOps/assign-brand/index';
  import UploadPackage from '@/views/DevOps/upload-package/index';
  import UploadPackageAPP from '@/views/DevOps/upload-package/index';
  import LargeScreenMaintenance from '@/views/DevOps/largeScreenMaintenance/index';

  export default {
    name: 'index',
    components: {
      VoyageNumber,
      AssignSuppliers,
      AssignBrand,
      UploadPackage,
      UploadPackageAPP,
      LargeScreenMaintenance,
    },
    methods: {
      // 开放航次
      btnClick(str) {
        switch (str) {
          case 'voyageNumber':
            this.$refs.voyageNumberRef.openDialog();
            break;
          case 'assignSuppliers':
            this.$refs.assignSuppliersRef.openDialog();
            break;
          case 'assignBrand':
            this.$refs.assignBrandRef.openDialog();
            break;
          case 'uploadPackage':
            this.$refs.uploadPackageRef.openDialog();
            break;
          case 'uploadPackageAPPRef':
            this.$refs.uploadPackageAPPRef.openDialog();
            break;
          case 'largeScreenMaintenance':
            this.$refs.largeScreenMaintenanceRef.openDialog();
            break;
        }
      },
    },
  };
</script>

<style lang='scss' scoped>
  .DevOps {
    padding: 20px;
    height: 96%;
  }

  .el-divider--horizontal {
    margin: 16px 0;
    height: 3px;
  }

  .el-divider {
    background-color: #487dd0;
  }
</style>
