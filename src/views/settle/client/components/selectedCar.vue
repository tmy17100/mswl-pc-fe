<template>
  <div>
    <div class='nav'>
      <div class='navContainer' style='width: 240px'>
        <p>批次号：</p>
        <el-input v-model='queryForm.pch' size='mini' style='width:150px' placeholder='请输入对账单编号' />
      </div>
      <div class='navContainer' style='width: 240px'>
        <p>运单号：</p>
        <el-input v-model='queryForm.pch' size='mini' style='width:150px' placeholder='请输入对账单编号' />
      </div>
      <div class='navContainer' style='width: 240px'>
        <p>车架号：</p>
        <el-input v-model='queryForm.pch' size='mini' style='width:150px' placeholder='请输入对账单编号' />
      </div>
      <div class='navBtn ml20'>
        <el-button size='small' class='searchBtn' @click='searchBtn'>查询</el-button>
        <el-button size='small' class='resetBtn' @click='resetBtn'>重置</el-button>
      </div>
    </div>
    <div class='content'>
      <div class='tableContainer'>
        <el-table
          v-loading='tableLoad'
          :data='tableData'
          style='width: 100%'
          border
          stripe
          :header-cell-style='headerCellStyle'
          :cell-style='cellStyle'
        >
          <el-table-column label='序号' align='center' type='index' />
          <el-table-column label='批次号' prop='fwmc' align='center' show-overflow-tooltip />
          <el-table-column label='运单号' prop='ggxh' align='center'
                           show-overflow-tooltip />
          <el-table-column label='车架号' prop='sl' align='center' show-overflow-tooltip />
          <el-table-column label='起始地' prop='je' align='center' show-overflow-tooltip />
          <el-table-column label='交车地' prop='sl' align='center' show-overflow-tooltip />
          <el-table-column label='含税价' prop='se' align='center' show-overflow-tooltip />
          <el-table-column label='不含税价' prop='se' align='center'
                           show-overflow-tooltip />

        </el-table>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'selectedCar',
  data() {
    return {
      // 表格数据
      tableData: [],
      // loading
      tableLoad: false,
      // 表头样式
      headerCellStyle: {
        color: '#3B3B3B',
        'font-size': '13px',
        height: '48px',
        background: '#E8E8E8',
      },
      // 单元格样式
      cellStyle: {
        color: '#7F7F7F',
        'font-size': '13px',
        height: '52px',
      },
      // 搜索条件
      queryForm: {
        pch: '',
      },
    };
  },
};
</script>

<style lang='scss' scoped>
.nav {
  width: 100%;
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  .navContainer p {
    display: inline-block;
    width: 90px;
    text-align: right;
  }

  &Container {
    width: 200px;
    display: flex;
    align-items: center;
    margin-right: 5px;
    margin-bottom: 5px;

    p {
      font-size: 14px;
      color: rgba(16, 16, 16, 100);
    }
  }

  &Btn {
    display: flex;
    align-items: center;
    margin-bottom: 5px;
  }

  ::v-deep {
    label.el-form-item__label {
      font-weight: 500;
      color: #101010;
    }
  }
}

.ml20 {
  margin-left: 20px;
}
</style>
