function setMap(drop, line) {
  // 基于准备好的dom，初始化echarts实例
  var myChart = echarts.init(document.getElementById('map_1'));
  var color = ['#F44336', '#E91E63', '#9C27B0', '#673AB7', '#2980B9', '#3498DB', '#1ABC9C', '#16A085', '#27AE60', '#2ECC71', '#F1C40F', '#F39C12', '#E67E22', '#D35400']

  var dropList = {
    name: '',
    type: 'effectScatter',
    coordinateSystem: 'geo',
    zlevel: 3,
    rippleEffect: {
      brushType: 'stroke'
    },
    label: {
      normal: {
        show: true,
        position: 'right',
        formatter: '{b}'
      }
    },
    symbolSize: function (val) {
      return val[2] / 8;
    },
    itemStyle: {
      normal: {
        color: color[0]
      }
    },
    data: drop
  }

  var series = [];
  line.forEach(function (item, i) {
    item.forEach(itemItem => {
      series.push({
        name: `${itemItem.fromName}-${itemItem.toName}`,
        type: 'lines',
        zlevel: 2,
        symbol: ['none', 'arrow'],
        symbolSize: 10,
        effect: {
          show: true,
          period: 6,
          trailLength: 0,
          symbol: 'arrow',
          symbolSize: 5
        },
        lineStyle: {
          normal: {
            color: color[i] || randomHexColor(),
            width: 2,
            opacity: 0.6,
            curveness: 0.2
          }
        },
        data: item
      });
    })
  });
  series.push(dropList)

  var option = {
    tooltip: {
      trigger: 'item',
      formatter: function (params) {
        return params.componentSubType === 'lines' ? params.seriesName : params.name
      }
    },

    geo: {
      map: 'china',
      label: {
        emphasis: {
          show: false
        }
      },
      roam: true,//禁止其放大缩小
      zoom: 1.25,
      itemStyle: {
        normal: {
          areaColor: 'rgba(37,80,236,.6)',
          shadowColor: 'rgba(0,11,63,.6)',
          shadowBlur: '20',
          borderWidth: '0.5',
          borderColor: '#5263ec'
        },

        emphasis: {
          areaColor: '#293fff',
          shadowColor: 'rgba(39,130,255,.9)',
          shadowBlur: '10',
          borderColor: '#ffffff'
        }
      },

    },

    series: series
  };

  myChart.setOption(option);
  window.addEventListener("resize", function () {
    myChart.resize();
  });
}
