<template>
  <div class="waterway-or-intermodal-transportation">
    <div style="margin-bottom: 10px;">
      <el-button @click="onClickAdd" type="primary" size="small">新增</el-button>
      <el-button type="text">下载模版</el-button>
      <el-button type="text">批量导入</el-button>
      <el-button type="text">导出数据</el-button>
    </div>
    <div class="table-wrap">
      <div class="table-inner">
        <el-table
          :data='TableDatas'
          stripe
          :header-cell-style="{color:'#3B3B3B','font-size':'13px','height':'48px',background:'#E8E8E8'}"
          :cell-style="{'color':'#7F7F7F','font-size':'13px','height':'52px',}"
        >
          <el-table-column label='序号' align='center' width='50px' type='index' />
          <el-table-column label='委托商' prop='' align='center' />
          <el-table-column label='品牌' prop='' align='center' />
          <el-table-column label='业务员1' prop='' align='center' />
          <el-table-column label='业务员2' prop='' align='center' />
          <el-table-column label='属性' prop='' align='center' />
          <el-table-column label='标车系数' prop='' align='center' />
          <el-table-column label='流向' prop='' align='center' />
          <el-table-column label='运输方式' prop='' align='center' />
          <el-table-column label='起始地' prop='' align='center' />
          <el-table-column label='目的地' prop='' align='center' />
          <el-table-column label='装船港' prop='' align='center' />
          <el-table-column label='卸船港' prop='' align='center' />
          <el-table-column label='江运航线' prop='' align='center' />
          <el-table-column label='船运单位' prop='' align='center' />
          <el-table-column label='数量（自然车）' prop='' align='center'>
            <el-table-column label='ms船' prop='' align='center' />
            <el-table-column label='非ms船' prop='' align='center' />
            <el-table-column label='合计' prop='' align='center' />
          </el-table-column>
          <el-table-column label='收入' prop='' align='center' />
          <el-table-column label='成本' prop='' align='center' />
          <el-table-column label='毛利' prop='' align='center' />
          <el-table-column label='毛利占比' prop='' align='center' />
          <el-table-column label='江运收入' prop='' align='center'>
            <el-table-column label='ms' prop='' align='center' />
            <el-table-column label='非ms' prop='' align='center' />
            <el-table-column label='小计' prop='' align='center' />
          </el-table-column>
          <el-table-column label='公路收入' prop='' align='center'>
            <el-table-column label='集港费' prop='' align='center' />
            <el-table-column label='配送费' prop='' align='center' />
            <el-table-column label='小计' prop='' align='center' />
          </el-table-column>
          <el-table-column label='公路支出' prop='' align='center'>
            <el-table-column label='集港费' prop='' align='center' />
            <el-table-column label='配送费' prop='' align='center' />
            <el-table-column label='小计' prop='' align='center' />
          </el-table-column>
          <el-table-column label='自然车折标车量' prop='' align='center'>
            <el-table-column label='ms船' prop='' align='center' />
            <el-table-column label='非ms船' prop='' align='center' />
            <el-table-column label='小计' prop='' align='center' />
          </el-table-column>
          <el-table-column label='操作' width='210' align='center' fixed="right">
            <template slot-scope='scope'></template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <!-- 新增/修改弹窗 -->
    <el-dialog :title='editTitle' :visible.sync='editDialogVisible' width='800px' center @close='editDialogClose' :close-on-click-modal='false' top='10vh'>
      <div class='company'>
        <el-form :model='editData' label-width='100px' label-position="right" :inline="true">
          <el-row>
            <el-col :span="12">
              <el-form-item label="委托商：">
                <el-select v-model="editData.consignor" placeholder="请选择委托商" size="small" style="width: 260px;">
                  <el-option v-for="item in consignorOption" :key="item.id" :label="item.customerName" :value="item.customerName"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="品牌：">
                <el-select v-model="editData.brand" placeholder="请选择品牌" size="small" style="width: 260px;">
                  <el-option v-for="item in brandOption" :key="item.id" :label="item.brand" :value="item.brand"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="业务人员1：">
                <el-input v-model="editData.name" placeholder="请输入业务人员1，格式：姓名，百分比" size="small" style="width: 260px;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="业务人员2：">
                <el-input v-model="editData.name" placeholder="请输入业务人员2，格式：姓名，百分比" size="small" style="width: 260px;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="属性：">
                <el-select v-model="editData.name" placeholder="请选择属性" size="small" style="width: 260px;"></el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="标车系数：">
                <el-input v-model="editData.name" placeholder="请输入标车系数" size="small" style="width: 260px;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="流向：">
                <el-select v-model="editData.name" placeholder="请选择流向" size="small" style="width: 260px;"></el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="运输方式：">
                <el-select v-model="editData.name" placeholder="请选择运输方式" size="small" style="width: 260px;"></el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="起始地：">
                <el-input v-model="editData.name" placeholder="请输入起始地" size="small" style="width: 260px;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="目的地：">
                <el-input v-model="editData.name" placeholder="请输入目的地" size="small" style="width: 260px;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="装船港：">
                <el-select v-model="editData.name" placeholder="请选择装船港" size="small" style="width: 260px;"></el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="卸船港：">
                <el-select v-model="editData.name" placeholder="请选择卸船港" size="small" style="width: 260px;"></el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="江运航线：">
                <el-input v-model="editData.name" placeholder="请输入江运航线" size="small" style="width: 260px;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="船运单位：">
                <el-input v-model="editData.name" placeholder="请输入船运单位" size="small" style="width: 260px;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="数量（自然车）-ms船：" label-width="170px">
                <el-input v-model="editData.name" placeholder="请输入ms船数量" size="small" style="width: 190px;"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="数量（自然车）-非ms船：" label-width="190px">
                <el-input v-model="editData.name" placeholder="请输入非ms船数量" size="small" style="width: 170px;"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div class='btnContainer'>
          <el-button class='searchBtn' @click='onClickSure' size='small'>确定</el-button>
          <el-button class='resetBtn' @click='editDialogVisible = false' size='small'>取消</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { getMapCustomer, getMapBrands } from '@/service/vehiclelog';
  export default {
    data() {
      return {
        editTitle: '', // 新增 - 修改
        editDialogVisible: false,
        TableDatas: [],
        editData: {},
        consignorOption: [],
        brandOption: [],
      }
    },
    mounted() {
      this.getOption();
    },
    methods: {
      onClickAdd() {
        this.editTitle = '新增';
        this.editDialogVisible = true;
      },
      editDialogClose() {},
      onClickSure() {},
      async getOption() {
        const resConsignor = await getMapCustomer();
        const resBrand = await getMapBrands();
        this.consignorOption = resConsignor.data;
        // console.log(resBrand.data);
        this.brandOption = resBrand.data;
      },
    },
  }
</script>

<style lang="scss" scoped>
  .waterway-or-intermodal-transportation {
    height: 100%;
    display: flex;
    flex-direction: column;
    .table-wrap {
      flex: 1;
      overflow: auto;
      position: relative;
      .table-inner {
        width: 100%;
        position: absolute;
      }
    }
  }
</style>
