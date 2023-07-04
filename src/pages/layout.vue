<template>
  <div class="layout-container">
    <div class="layout-aside">
      <div class="aside-logo"><img src="../assets/images/aside-logo.jpg"></div>
      <div class="aside-nav">
        <el-menu default-active="2" background-color="#3f3f3f" text-color="#959595"
                 active-text-color="#fff" :unique-opened="true" style="width: 221px">
          <el-submenu index="1">
            <template slot="title">
              <i class="el-icon-location"></i>
              <span>导航一</span>
            </template>
            <el-menu-item-group>
              <template slot="title">分组一</template>
              <el-menu-item index="1-1">选项1</el-menu-item>
              <el-menu-item index="1-2">选项2</el-menu-item>
            </el-menu-item-group>
            <el-menu-item-group title="分组2">
              <el-menu-item index="1-3">选项3</el-menu-item>
            </el-menu-item-group>
            <el-submenu index="1-4">
              <template slot="title">选项4</template>
              <el-menu-item index="1-4-1">选项1</el-menu-item>
            </el-submenu>
          </el-submenu>
          <el-menu-item index="2">
            <i class="el-icon-menu"></i>
            <span slot="title">导航二</span>
          </el-menu-item>
          <el-menu-item index="3" disabled>
            <i class="el-icon-document"></i>
            <span slot="title">导航三</span>
          </el-menu-item>
          <el-menu-item index="4">
            <i class="el-icon-setting"></i>
            <span slot="title">导航四</span>
          </el-menu-item>
        </el-menu>
      </div>
    </div>
    <div class="layout-main">
      <div class="layout-header">
        <div class="header-logo"><img src="../assets/images/logo.jpg"></div>
        <ul class="header-fav">
          <li><i class="ui-icon i-icon">&#xe6b7;</i></li>
          <li><i class="ui-icon i-icon">&#xe710;</i></li>
          <li><i class="ui-icon i-icon">&#xe60e;</i></li>
          <li><i class="ui-icon i-icon">&#xe6a1;</i></li>
        </ul>
      </div>
      <div class="layout-view">
        <div class="view-location">配置中心 / 系统管理</div>
        <div class="view-container">
          <router-view></router-view>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'layout',
  };
</script>

<style lang="scss" scoped>
  @import '../style/mixin';

  .layout-container {
    @include sc(100%, 100%);
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    top: 0;
    @include fj();
    background-color: #f4f4f4;
    min-width: 1320px;
  }

  .layout-aside {
    width: 220px;
    height: 100%;
    background-color: #3f3f3f;
    overflow: hidden;
    .aside-logo {
      text-align: center;
      img {
        height: 84px;
      }
    }
  }

  .layout-main {
    flex: 1;
    position: relative;
  }

  .layout-header {
    @include wh(100%, 65px);
    background-color: #fff;
    border-bottom: 1px solid #e9e9e9;
    @include fj();
    align-items: center;
    position: absolute;
    left: 0;
    top: 0;
    .header-logo {
      img {
        height: 64px;
      }
    }
    .header-fav {
      @include fj(flex-end);
      li {
        border-left: 1px solid #e4e4e4;
      }
      .i-icon {
        display: inline-block;
        padding: 0 20px;
        line-height: 64px;
        @include sc(24px, #949494);
        cursor: pointer;
      }
    }
  }

  .layout-view {
    padding: 110px 24px 24px 24px;
    @include wh(100%, 100%);
    position: relative;
    .view-location {
      line-height: 44px;
      position: absolute;
      left: 24px;
      right: 24px;
      top: 65px;
    }
    .view-container {
      background-color: #fff;
      @include wh(100%, 100%);
      overflow: auto;
      padding: 24px;
    }
  }
</style>
