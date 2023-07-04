function setBrandE(brandEList) {
  var dom = document.getElementById('chart-container');
  var myChart = echarts.init(dom, '', {
    renderer: 'canvas',
    useDirtyRect: false
  });
  var color = ['#F44336', '#E91E63', '#9C27B0', '#673AB7', '#2980B9', '#3498DB', '#1ABC9C', '#16A085', '#27AE60', '#2ECC71', '#F1C40F', '#F39C12', '#E67E22', '#D35400']
  var legendData = brandEList.map(item => item.brand)
  var xData = brandEList[0].x
  var series = []

  brandEList.forEach((item, index) => {
    series.push({
      name: item.brand,
      type: 'line',
      itemStyle: {
        normal: {
          color: color[index] || randomHexColor(),
          lineStyle: {
            color: color[index] || randomHexColor(),
            width: 1
          },
        }
      },
      data: item.y
    })
  })

  var option;

  option = {
    grid: {
      left: '5%',
      right: '5%',
      top: '20%',
      bottom: '0%',
      containLabel: true
    },
    tooltip: {
      show: true,
      trigger: 'item'
    },
    legend: {
      show: true,
      x: 'center',
      left: '15%',
      right: '15%',
      icon: 'stack',
      itemWidth: 10,
      itemHeight: 10,
      textStyle: {
        color: '#1bb4f6'
      },
      data: legendData
    },
    xAxis: [
      {
        type: 'category',
        boundaryGap: false,
        axisLabel: {
          color: '#30eee9',
          rotate: 45
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: '#397cbc'
          }
        },
        axisTick: {
          show: false,
        },
        data: xData,
      }
    ],
    yAxis: [
      {
        type: 'value',
        axisLabel: {
          formatter: '{value}',
          textStyle: {
            color: '#2ad1d2'
          }
        },
        axisLine: {
          lineStyle: {
            color: '#27b4c2'
          }
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
          lineStyle: {
            color: '#11366e'
          }
        }
      },
    ],
    series: series
  };

  if (option && typeof option === 'object') {
    myChart.setOption(option);
  }

  window.addEventListener('resize', myChart.resize);
}
