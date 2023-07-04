<template>
  <div class="map-box">
    <div class="container" ref="container" id="container"></div>
    <div class="input-card-search" style="width: 420px" v-if="!showIpt">
      <span style="width:130px;padding-top:10px">围栏半径：</span>
       <el-input
       label="100px"
    placeholder="请输入围栏半径，单位(米)"
    v-model="subimtRadius">
  </el-input>

   <el-button slot="append" icon="el-icon-search" @click="chooseRadis"></el-button>

</div>
<div class="input-card" style="width: 120px" v-if="!showIpt">
   <button class="btn" @click="circleEditor.open()" style="margin-bottom: 5px">开始编辑</button>
   <button class="btn" @click="circleEditor.close()">结束编辑</button>
</div>
</div>
</template>

<script>
import MapLoader from "@/plugins/amap";
export default {
  data() {
    return {
      radius: '',
      center: [],
      subimtRadius: "",
      map: "",
      circleEditor: "",
    };
  },
  props: ["centerP","radiusP","showIpt"],
  mounted() {
    this.$nextTick(() => {
      this.init();
    });
  },
  methods: {
    init() {
      let that = this;

      let center=[];
      MapLoader().then((AMap) => {
        that.map = new AMap.Map("container", {
          center: [106.550464, 29.563761],
          // center:this.centerP,
          zoom: 14,
        });
        console.log(this.showIpt);
        var circle = new AMap.Circle({
          center: this.centerP,
          radius: this.radiusP, //半径
          borderWeight: 3,
          strokeColor: "#FF33FF",
          strokeOpacity: 1,
          strokeWeight: 6,
          strokeOpacity: 0.2,
          fillOpacity: 0.4,
          strokeStyle: "dashed",
          strokeDasharray: [10, 10],
          // 线样式还支持 'dashed'
          fillColor: "#1791fc",
          zIndex: 50,
        });

        circle.setMap(that.map);
        // 缩放地图到合适的视野级别
        that.map.setFitView([circle]);

        var circleEditor = new AMap.CircleEditor(that.map, circle);
        this.circleEditor = circleEditor;

        circleEditor.on("move", function (event) {
          console.log("触发事件：move");
        });

        circleEditor.on("adjust", function (event) {
          console.log("触发事件：adjust");
        });

        circleEditor.on("end", function (event) {
          debugger;
          console.log("触发事件： end");
          that.center =
            event.target.Ce.center.lng + "," + event.target.Ce.center.lat;
          that.$emit("child-event", that.center, event.target.Ce.radius, 1);
          that.$message.success("系统围栏已保存");

          // event.target 即为编辑后的圆形对象
        });
      });
    },
    chooseRadis() {
      debugger
      this.radius = this.subimtRadius;

      let that = this;
      MapLoader().then((AMap) => {
        that.map = new AMap.Map("container", {
          center: [106.550464, 29.563761],
          zoom: 14,
        });


        var circle = new AMap.Circle({
          center: that.centerP,
          radius: that.radius, //半径
          borderWeight: 3,
          strokeColor: "#FF33FF",
          strokeOpacity: 1,
          strokeWeight: 6,
          strokeOpacity: 0.2,
          fillOpacity: 0.4,
          strokeStyle: "dashed",
          strokeDasharray: [10, 10],
          // 线样式还支持 'dashed'
          fillColor: "#1791fc",
          zIndex: 50,
        });

        circle.setMap(that.map);
        // 缩放地图到合适的视野级别
        that.map.setFitView([circle]);

        var circleEditor = new AMap.CircleEditor(that.map, circle);
        this.circleEditor = circleEditor;

        circleEditor.on("move", function (event) {
          console.log("触发事件：move");
        });

        circleEditor.on("adjust", function (event) {
          console.log("触发事件：adjust");
        });

        circleEditor.on("end", function (event) {
          that.center =
            event.target.Ce.center.lng + "," + event.target.Ce.center.lat;
          that.$emit("child-event", that.center, event.target.Ce.radius, 1);
          that.$message.success("系统围栏已保存");
          // event.target 即为编辑后的圆形对象
        });
      });
    },
    open() {
      this.circleEditor.open();
    },
  },
};
</script>
<style>
.mzindex {
  z-index: 3000 !important;
}
</style>
<style lang="scss" scoped>
.map-box {
  width: 100%;
  height: 100%;
  position: relative;
  #tip {
    background-color: #ddf;
    color: #333;
    border: 1px solid silver;
    box-shadow: 3px 4px 3px 0px silver;
    position: absolute;
    top: 10px;
    right: 10px;
    border-radius: 5px;
    overflow: hidden;
    line-height: 20px;
    z-index: 1000;
  }
  #tip input[type="text"] {
    height: 25px;
    border: 0;
    padding-left: 5px;
    width: 280px;
    border-radius: 3px;
    outline: none;
  }
  .container {
    width: 100%;
    height: 600px;
  }
  .back {
    position: absolute;
    top: 10px;
    left: 10px;
    z-index: 100;
  }
  .input-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    word-wrap: break-word;
    background-color: #fff;
    background-clip: border-box;
    border-radius: 0.25rem;
    width: 22rem;
    border-width: 0;
    border-radius: 0.4rem;
    box-shadow: 0 2px 6px 0 rgb(114 124 245 / 50%);
    position: absolute;
    top: 10px;
    right: 10px;
    -ms-flex: 1 1 auto;
    flex: 1 1 auto;
    padding: 0.75rem 1.25rem;
  }

  .input-card-search {
    display: flex;
    flex-direction: row;
    min-width: 0;
    word-wrap: break-word;
    background-color: #fff;
    background-clip: border-box;
    border-radius: 0.25rem;
    width: 30rem;
    border-width: 0;
    border-radius: 0.4rem;
    box-shadow: 0 2px 6px 0 rgb(114 124 245 / 50%);
    position: absolute;
    -ms-flex: 1 1 auto;
    flex: 1 1 auto;
    top: 10px;
    left: 10px;
    padding: 0.75rem 1.25rem;
  }

  .btn {
    display: inline-block;
    font-weight: 400;
    text-align: center;
    white-space: nowrap;
    vertical-align: middle;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    border: 1px solid transparent;
    transition: color 0.15s ease-in-out, background-color 0.15s ease-in-out,
      border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
    background-color: transparent;
    background-image: none;
    color: #25a5f7;
    border-color: #25a5f7;
    padding: 0.25rem 0.5rem;
    line-height: 1.5;
    border-radius: 1rem;
    -webkit-appearance: button;
    cursor: pointer;
  }

  .btn:hover {
    background-color: #25a5f7;
    color: white;
  }
}
</style>
