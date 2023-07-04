<template>
  <div class="map-box">
    <div class="container" ref="container" id="container"></div>
<div class="input-card" style="width: 120px" v-if="!showIpt">
   <button class="btn" @click="open" style="margin-bottom: 5px">开始编辑</button>
   <button class="btn" @click="polyEditor.close()">结束编辑</button>
</div>
</div>
</template>

<script>
import MapLoader from "@/plugins/amap";
export default {
  data() {
    return {
      map: "",
      polyEditor: "",
    };
  },
  props: ["pointP","showIpt"],
  mounted() {
    this.$nextTick(() => {
      this.init();
    });
  },
  methods: {
    init() {
      let that = this;
      MapLoader().then((AMap) => {
        that.map = new AMap.Map("container", {
          center: [106.550464, 29.563761],
          zoom: 14,
        });
        console.log(this.pointP+"ddd")

        var path = this.pointP;

        var polygon = new AMap.Polygon({
          path: path,
          strokeColor: "#FF33FF",
          strokeWeight: 6,
          strokeOpacity: 0.2,
          fillOpacity: 0.4,
          fillColor: "#1791fc",
          zIndex: 50,
        });

        that.map.add(polygon);

        that.map.setFitView([polygon]);
        var polyEditor = new AMap.PolyEditor(that.map, polygon);
        that.polyEditor = polyEditor;

        that.polyEditor.on("addnode", function (event) {
          console.log("触发事件：addnode");
        });

        that.polyEditor.on("adjust", function (event) {
          console.log("触发事件：adjust");
        });

        that.polyEditor.on("removenode", function (event) {
          console.log("触发事件：removenode");
        });

        that.polyEditor.on("end", function (event) {
          let point="";
          event.target.Ce.path.forEach(e=>{
              point+=e.lng+",";
              point+=e.lat+",";
          })
          that.$emit("child-moment", point,2);
          that.$message.success("自定义围栏已保存");
          // event.target 即为编辑后的多边形对象
        });
      });
    },

    open() {
      this.polyEditor.open();
    },

    close() {
      this.polyEditor.close();
    },
  },
};
</script>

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
