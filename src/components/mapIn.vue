<template>
  <el-row class="tac">
    <el-col :span="5">
      <el-menu
        :default-active="type+''"
        class="el-menu-vertical-demo"
        @open="handleOpen"
        @close="handleClose"
      >
        <el-menu-item index="1" @click="goTo('/circle')">
          <i class="el-icon-menu"></i>
          <span slot="title">系统围栏</span>
        </el-menu-item>
        <el-menu-item index="2" @click="goTo('/moment')">
          <i class="el-icon-setting"></i>
          <span slot="title">自定义围栏</span>
        </el-menu-item>
      </el-menu>
    </el-col>
    <el-col :span="19">
      <map-circle
        @child-event="parentEvent"
        v-if="!flag"
        :centerP="center"
        :radiusP="radius"
      ></map-circle>
      <map-Moment
        @child-moment="parentMoment"
        v-if="flag"
        :pointP="point"
      ></map-Moment>
    </el-col>
  </el-row>
</template>

<script>
import mapMoment from "@/components/mapMoment";
import mapCircle from "@/components/mapCircle";
export default {
  props: ["center", "radius", "point", "type"],
  components: { mapCircle, mapMoment },

  data() {
    return {
      flag: false,
    };
  },
  created() {
    this.flag=this.type==1?this.flag:true
  },
  methods: {
    parentMoment(point, flag) {
      this.$emit("child-moment-end", point, flag);
    },
    parentEvent(center, radius, flag) {
      debugger;
      this.$emit("child-end", center, radius, flag);
    },
    handleOpen(key, keyPath) {
      console.log(key, keyPath);
    },
    handleClose(key, keyPath) {
      console.log(key, keyPath);
    },
    goTo(path) {
      if (path == "/circle") {
        this.flag = false;
      } else {
        this.flag = true;
      }
    },
  },
};
</script>

<style>
</style>