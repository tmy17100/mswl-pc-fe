<template>
  <div class="logisticsConfig">
    <div class="nav">
      <el-form :model="form" label-width="100px" :inline="true" class="demo-form-inline flex1">
        <el-form-item label="线路名称:">
          <el-input v-model="form.lineName" size="mini" placeholder="请输入线路名称"></el-input>
        </el-form-item>
        <el-form-item label="线路类型:">

          <el-select v-model="form.lineType" filterable size="mini" placeholder="请选择线路类型">
            <el-option label="全部" value=""></el-option>
            <el-option label="公路" value="1"></el-option>
            <el-option label="水路" value="2"></el-option>
            <el-option label="水陆联运" value="3"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="起始地:">
          <el-input v-model="form.startAddressName" size="mini" placeholder="请输入线路起运地"></el-input>
        </el-form-item>
        <el-form-item label="目的地:">
          <el-input v-model="form.endAddressName" size="mini" placeholder="请输入线路目的地"></el-input>
        </el-form-item>

        <el-form-item label="合同状态:">

          <el-select v-model="form.status" filterable size="mini" placeholder="全部">
            <el-option label="全部" value=""></el-option>
            <el-option label="启用中" value="1"></el-option>
            <el-option label="禁用中" value="0"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button size="small" class="searchBtn" @click="searchBtn">查询</el-button>
          <el-button size="small" class="resetBtn" @click="resetBtn">重置</el-button>
          <el-button size="small" type="primary" @click="addBtn">新增</el-button>
        </el-form-item>

      </el-form>
    </div>
    <div class="content">
      <div class="tableContainer">
        <el-table
          v-loading="tableLoad"
          :data="TableDatas"
          style="width: 100%"
          border
          stripe
           :header-cell-style="{color:'#3B3B3B','font-size':'13px','height':'48px',background:'#E8E8E8'}"
        >
          <el-table-column label="序号" align="center" width="50px">
            <div slot-scope="scope">{{scope.$index+1}}</div>
          </el-table-column>
          <el-table-column prop="lineName" label="线路名称" align="center"/>
          <el-table-column prop="lineType" label="线路类型" align="center">
            <template slot-scope="scope">
              {{scope.row.lineType | typeFilter}}
            </template>
          </el-table-column>
          <el-table-column prop="startAddressName" label="起运地" align="center"/>
          <el-table-column prop="endAddressName" label="目的地" align="center"/>
          <el-table-column prop="estimateTime" label="耗时" align="center"/>
          <el-table-column prop="distance" label="距离(km)" align="center"/>
          <el-table-column prop="status" label="状态" align="center">
            <template slot-scope="scope">
              {{scope.row.status |statusFilter}}
            </template>
          </el-table-column>
          <el-table-column label="操作" width="210" align="center">
            <template slot-scope="scope">
              <div>
                <el-button size="mini" class="searchBtn" type="primary"
                           @click="detailClick(scope.row)">详情
                </el-button>
                <el-button size="mini" type="danger" @click="DisableClick(scope.row)"
                           v-if="scope.row.status ==1 ">禁用
                </el-button>
                <el-button size="mini" type="primary" @click="EnableClick(scope.row)"
                           v-if="scope.row.status ==0 ">启用
                </el-button>
                <el-button size="mini" class="yellow-bg" @click="modifyClick(scope.row)">修改
                </el-button>


              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="paginationContainer">
        <el-pagination
          background
          :page-sizes="[10, 20, 30, 40]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="contractSizeChange"
          @current-change="contractCurrentChange"
          :current-page.sync="form.page"
          :page-size="form.rows"
        />
      </div>
    </div>

    <el-dialog :title="dialogTitle" :visible.sync="addflag" width='623px' center
               @close="dialogClose">
      <div class="add">
        <el-form :model="addform" label-width="100px" :rules="rules" ref="ruleForm"
                 class="demo-ruleForm">
          <div-border label="基础信息">
            <div>

              <el-form-item label="线路名称:" style="margin-top:15px;" prop="lineName">
                <el-input v-model="addform.lineName" size="mini" placeholder="请输入维修内容"></el-input>
              </el-form-item>
              <el-form-item label="线路类型:" prop="lineType">
                <el-radio-group v-model="addform.lineType" @change="lineTypeChange">
                  <el-radio :label="1">公路</el-radio>
                  <el-radio :label="2">水路</el-radio>
                  <el-radio :label="3">水陆联运</el-radio>
                </el-radio-group>

              </el-form-item>

            </div>
          </div-border>
          <div-border label="选择线路" v-if="addform.lineType !==3">
            <div>


              <el-form-item label="起始类型:" style="margin-top:15px;" prop="startType">
                <el-radio-group v-model="addform.startType"
                                @change="radioChange(addform.startType,1)">
                  <el-radio :label="1">委托商</el-radio>
                  <el-radio :label="2">港口</el-radio>
                  <el-radio :label="3">经销商</el-radio>
                </el-radio-group>

              </el-form-item>
              <el-form-item label="起始地:" prop="startAddress" style="margin-bottom: 0">

                <el-select v-if="addform.startType!==1" filterable v-model="addform.startAddress" size="mini" placeholder="请选择起始地地址"
                           value-key="id">
<!--                  港口和经销商 地址名字不一样，进行判断-->
                  <el-option v-for="(item,index) in startAddressList" :label="addform.startType===2 ? item.supplier_name:item.shorter_name"
                             :value="item" :key="`${index}a`"></el-option>

                </el-select>
                <el-cascader
                  size="mini"
                  style="width: 100%"
                  v-if="addform.startType===1"
                  v-model="addform.startAddress"
                  placeholder="请选择起始位置"
                  :options="startAddressList"
                  :props="{
                    value: 'id',
                    label:'customerName',
                    children: 'warehouseList'
                  }"
                  clearable filterable
                  @change="handleChange"></el-cascader>
              </el-form-item>
              <div style="margin-left: 80px;width: 430px;color: #999999;">{{addform.startType ===1 ? addform.startAddress[1] ?consignorMap.get(addform.startAddress[1]).addr:'' :addform.startAddress.address}}</div>
              <el-form-item label="到达类型:" prop="arriveType">
                <el-radio-group v-model="addform.arriveType"
                                @change="radioChange(addform.arriveType,2)">
                  <el-radio :label="1">委托商</el-radio>
                  <el-radio :label="2">港口</el-radio>
                  <el-radio :label="3">经销商</el-radio>
                </el-radio-group>

              </el-form-item>
              <el-form-item label="目的地:" prop="endAddress" style="margin-bottom: 0">

                <el-select v-if="addform.arriveType !==1" filterable v-model="addform.endAddress" size="mini" placeholder="请选择目的地地址"
                           value-key="id" >
                  <el-option v-for="(item,index) in endAddressList" :label="addform.arriveType===2 ? item.supplier_name:item.shorter_name"
                             :value="item" :key="`${index}a`"></el-option>
                </el-select>
                <el-cascader
                  size="mini"
                  style="width: 100%"
                  v-if="addform.arriveType ===1"
                  v-model="addform.endAddress"
                  placeholder="请选择起始位置"
                  :options="endAddressList"
                  :props="{
                    value: 'id',
                    label:'customerName',
                    children: 'warehouseList'
                  }"
                  clearable filterable
                  @change="handleChange"></el-cascader>
              </el-form-item>
<!--              判断是否为委托商  -->
<!--              consignorMap map初始化没有数据会报错 先进行判断 然后获取详细地址-->
              <div style="margin-left: 80px;width: 430px;color: #999999;">{{addform.arriveType ===1 ?addform.endAddress[1] ?consignorMap.get(addform.endAddress[1]).addr:'' :addform.endAddress.address}}</div>
              <div class="estimated">
                <el-form-item label="预计耗时:" prop="estimateTime">
                  <el-input v-model="addform.estimateTime" size="mini" placeholder="请输入预计耗时多少"
                            style="margin-top: 7px">
                    <el-select v-model="addform.repairContent" filterable slot="append" placeholder="请选择"
                               ref="selectValue">
                      <el-option label="时" value="时"></el-option>
                      <el-option label="天" value="天"></el-option>
                      <el-option label="周" value="周"></el-option>
                    </el-select>
                  </el-input>
                </el-form-item>
              </div>
              <el-form-item label="距离(km):" style="margin-bottom:15px;" prop="distance">
                <el-input v-model="addform.distance" size="mini" placeholder="请输入距离"></el-input>
              </el-form-item>


            </div>
          </div-border>
          <div-border label="选择线路" v-if="addform.lineType ===3">
            <div class="repair">
              <div class="repairBotem">
                <el-button size="mini" type="primary" @click="addStep">添加</el-button>
                <el-button size="mini" type="danger" @click="clearStep">删除</el-button>
                <el-button size="mini" type="info" @click="reset">重置</el-button>

              </div>
              <div class="repairSteps">
                <el-steps direction="vertical" :space="65">
                  <el-step v-for="(item,index) in stepList" :key="`${index}n`">

                    <div slot="title" v-if="index%2===0 ">
<!--                      <el-cascader-->
<!--                        ref="areaCascader"-->
<!--                        :options="options2"-->
<!--                        size="mini" filterable-->
<!--                        v-model="item.startType"-->
<!--                        @active-item-change="handleItemChange"-->
<!--                        @change="handleChange(item.startType,index)"-->
<!--                        :props="props"-->
<!--                      ></el-cascader>-->
                      {{item.address_type |endAddressTypeName}}
                    </div>
                    <div slot="icon" v-if="index%2 !==0">
                      <el-select v-model="item.lineType" filterable size="mini" placeholder="选择类型"
                                 @change="lineTypeSelectChange(item.lineType,index)" value-key="id">
                        <el-option v-for="(item,index) in item.lineTypeList" :label="`${item.lineName}-${item.lineTypeStr}`" :value="item.id" :key="`${index}cc`">
                          <span style="float: left">{{ item.lineName }}</span>
                          <span style="float: right; color: #8492a6; font-size: 13px">{{ item.lineTypeStr }}</span>
                        </el-option>
                      </el-select>
                    </div>
                    <div slot="description" v-if="index%2===0 ">
                      {{item.Address.name}}
                    </div>
                  </el-step>

                </el-steps>
              </div>
              <div class="estimated">
                <el-form-item label="预计耗时:" prop="estimateTime">
                  <el-input v-model="addform.estimateTime" size="mini" placeholder="请输入预计耗时多少"
                            style="margin-top: 7px">
                    <el-select v-model="addform.repairContent" filterable slot="append" placeholder="请选择"
                               ref="selectValue">
                      <el-option label="时" value="时"></el-option>
                      <el-option label="天" value="天"></el-option>
                      <el-option label="周" value="周"></el-option>
                    </el-select>
                  </el-input>
                </el-form-item>
              </div>
              <el-form-item label="距离(km):" style="margin-bottom:15px;" prop="distance">
                <el-input v-model="addform.distance" size="mini" placeholder="请输入距离"></el-input>
              </el-form-item>
            </div>
          </div-border>
        </el-form>
        <div class="btnContainer">
          <el-button size="medium" class="searchBtn" :loading="addLoad" @click="addClick">{{dilogNumber ===1 ? '添加' :'修改'}}
          </el-button>
          <el-button size="medium" class="resetBtn" @click="dialogClose">关闭</el-button>
        </div>
      </div>


    </el-dialog>

    <el-dialog title="详情" :visible.sync="detailDialogVisible" width='623px' center
               @close="dialogClose">
      <div class="detail">
        <div class="baseInfo">
          <div class="baseInfoTitle">
            <div class="line"/>
            <span>基础信息</span>
            <p>{{detailData.stateStr}}</p>
          </div>
          <el-form :model="detailData" label-position="left">
            <div class="baseInfoContent">

              <el-form-item label="线路名称:">
                <span>{{detailData.lineName}}</span>
              </el-form-item>
              <el-form-item label="线路类型:">
                <span>{{detailData.lineType |typeFilter}}</span>
              </el-form-item>


            </div>
            <div class="baseInfoTitle">
              <div class="line"/>
              <span>选择线路</span>
            </div>
            <div class="baseInfoContent" v-if="detailData.lineType !==3">
              <el-form-item label="起始类型:">
                <span>{{detailData.startAddressType|endAddressTypeName}}</span>
              </el-form-item>
              <el-form-item label="起始地:">
                <span>{{detailData.startAddressName}}</span>
              </el-form-item>
              <el-form-item label="到达类型:">
                <span>{{detailData.endAddressType|endAddressTypeName}}</span>
              </el-form-item>
              <el-form-item label="目的地:">
                <span>{{detailData.endAddressName}}</span>
              </el-form-item>
              <el-form-item label="预计耗时:">
                <span>{{`${detailData.estimateTime}${detailData.timeUnit}`}}</span>
              </el-form-item>
              <el-form-item label="距离(km):">
                <span>{{detailData.distance}}</span>
              </el-form-item>
            </div>
            <div class="baseInfoContent" v-if="detailData.lineType ===3">
              <div class="repairSteps">
                <el-steps direction="vertical" :space="65">
                  <el-step v-for="(item,index) in stepList" :key="`${index}n`">
                    <div slot="title" v-if="index%2===0 ">
<!--                      <el-cascader-->
<!--                        ref="areaCascader"-->
<!--                        :options="options2"-->
<!--                        size="mini" filterable-->
<!--                        v-model="item.startType"-->
<!--                        @active-item-change="handleItemChange"-->
<!--                        @change="handleChange(item.startType,index)"-->
<!--                        :props="props"-->
<!--                        disabled-->
<!--                      ></el-cascader>-->
                      {{item.address_type |endAddressTypeName}}

                    </div>
                    <div slot="icon" v-if="index%2 !==0">
                      <el-select v-model="item.lineType" filterable size="mini" placeholder="选择类型"
                                 @change="lineTypeSelectChange(item.lineType,index)" value-key="id">
                        <el-option v-for="(item,index) in item.lineTypeList" :label="`${item.lineName}-${item.lineTypeStr}`" :value="item.id" :key="`${index}cc`">
                          <span style="float: left">{{ item.lineName }}</span>
                          <span style="float: right; color: #8492a6; font-size: 13px">{{ item.lineTypeStr }}</span>
                        </el-option>
                      </el-select>
                    </div>
                    <div slot="description" v-if="index%2===0 ">
                      {{item.Address.name}}
                    </div>
                  </el-step>

                </el-steps>
              </div>
            </div>
          </el-form>
          <div class="operation">
            <div class="operationTitle">
              <div class="line"/>
              <span>操作记录</span>
            </div>
            <!--            :icon="activity.icon"-->
            <div class="baseInfoContent">
              <el-table :data="operationData" border
                        :header-cell-style="{background:'#E8E8E8',color:'#3B3B3B'}">
                <el-table-column prop="createTime" label="操作时间" align="center" width="160px"/>
                <el-table-column prop="operateType" label="操作类型" align="center"/>
                <el-table-column prop="operationName" label="操作人" align="center"/>
                <el-table-column prop="remark" label="备注" align="center"/>
              </el-table>
            </div>
          </div>
        </div>

      </div>

    </el-dialog>
  </div>
</template>

<script>
  import divBorder from "@/components/divBorder";
  import {
    lineConfigureIsEnable,
    lineConfigurePageList,
    lineConfigureAdd,
    lineConfigureUpdate,
    lineConfigDetail,
    vehicleDeployInfoCvGetTypeInfo,
    lineConfigListByAddr,
    vehiclePublicSelectWarehouse,
    supplierPublicSelectPort,
    supplierPublicSelectDistributor,
  } from "@/service/vehiclelog";

  export default {
    components: {
      divBorder,
    },

    data() {
      let checkOvertime = (rule, value, callback) => {
        let fallEnd = this.$refs.selectValue ? this.$refs.selectValue.value : value;
        // const reg = new RegExp(/^\S$/)
        if (value && fallEnd) {
          callback()
        } else {
          if (!value) {
            callback(new Error('请输入预计耗时多少'))
          }
          if (!fallEnd) {
            callback(new Error('请选择预计耗时单位'))
          }
        }

      }
      return {
        form: {
          lineName: "",
          lineType: "",
          startAddressName: '',
          endAddressName: '',
          status: "",
          page: 1,
          rows: 10,

        },
        total: 0,
        tableLoad: false,
        TableDatas: [],
        stepList: [
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
        ],
        AddressMap:new Map(),

        addform: {
          lineName: '',//线路名称
          lineType: '',//线路类型
          startType: '',//起始类型
          startAddress: '',//起运地
          endAddress: '',//目的地
          arriveType: '',//到达类型
          estimateTime: '',//预计耗时
          distance: '',//距离
          repairContent: ""
        },
        detailData: {},
        operationData: [],
        detailDialogVisible: false,
        dialogTitle: '',
        addLoad:false,
        // 1 为添加 2 修改
        dilogNumber: 1,
        addflag: false,
        modifyflag: false,
        startAddressList: [],
        endAddressList: [],
        options2: [{
          value: '1',
          label: '委托商',
          cities: []
        }, {
          value: '2',
          label: '经销商',
          cities: []
        }, {
          value: '3',
          label: '仓库',
          cities: []
        }, {
          value: '4',
          label: '港口',
          cities: []
        }],
        props: {
          value: 'value',
          label: 'label',
          children: 'cities'
        },
        consignorMap:new Map(),
        addressMap: new Map(),
        lineTypeList:[],
        rules: {
          lineName: {required: true, message: '请输入线路名称', trigger: 'blur'},
          lineType: {required: true, message: '请选择线路类型', trigger: 'blur'},
          startType: {required: true, message: '请选择起始类型', trigger: 'blur'},
          startAddress: {required: true, message: '请选择起运地地址', trigger: 'blur'},
          arriveType: {required: true, message: '请选择到达类型', trigger: 'blur'},
          endAddress: {required: true, message: '请选择目的地地址', trigger: 'blur'},
          estimateTime: {required: true, validator: checkOvertime, trigger: 'blur'},
          distance: [{required: true, message: '请输入距离', trigger: 'blur'},
            {pattern: /^([0-9]+\.?[0-9]*|-[0-9]+\.?[0-9]*)$/, message: '请输入数字'},
            {pattern: /^(\d+|\d+\.\d{1,2})$/, message: '最多两位小数'}, {
              pattern: /^\d{1,4}$/,
              message: '位数过多'
            },],
        }
      };

    },
    filters: {
      typeFilter(val) {
        let text = '';
        switch (val) {
          case 1:
            text = '公路'
            break;
          case 2:
            text = '水路'
            break;
          case 3:
            text = '水陆联运'
            break;
        }
        return text;
      },
      statusFilter(val) {
        let text = '';
        switch (val) {
          case 1:
            text = '启用中'
            break;
          case 0:
            text = '禁用中'
            break;
        }
        return text;
      },
      endAddressTypeName(val) {
        let text = '';
        switch (val) {
          case 1:
            text = '委托商'
            break;
          case 2:
            text = '经销商'
            break;
          case 3:
            text = '仓库'
            break;
          case 4:
            text = '港口'
            break;
        }
        return text;
      }
    },
    created() {
      this.$nextTick(() => {
        this._lineConfigurePageList()
      })
      // this.options2.forEach(async (item, index) => {
      //   let res = await vehicleDeployInfoCvGetTypeInfo(item.value)
      //   item.cities = res.data.map((item) => {
      //     return {
      //       value: item.id,
      //       label: item.address
      //     }
      //   })
      // })
    },
    methods: {
      async _lineConfigurePageList() {
        this.tableLoad = true;
        let res = await lineConfigurePageList({
          ...this.form,


        })
        this.tableLoad = false
        if (res.status !== 0) {
          return this.$message.error(res.message)
        }
        this.TableDatas = res.data.records
        this.total = res.data.total
      },
      //保存二级下拉第一层id
      async _vehiclePublicSelectWarehouse(){

      },
      async _vehicleDeployInfoCvGetTypeInfo(index) {
        if (index ==2){
          let portRes =await supplierPublicSelectPort()
          if (portRes.status !==0) return this.$message.error(portRes.message);
          return portRes.data
        }else if (index ==3){
          const res = await supplierPublicSelectDistributor();
          if(res.status !== 0) return this.$message.error(res.message);
          return res.data
        }

      },
      searchBtn() {
        this.form.page = 1;
        this._lineConfigurePageList()
      },
      resetBtn() {
        for (const argumentsKey in this.form) {
          this.form[argumentsKey] = ''
        }
        this.form.page = 1
        this.form.rows = 10

      },
      addBtn() {
        // 1 为添加 2 修改
        this.dilogNumber = 1
        this.dialogTitle = "新增路线"
        this.addflag = true
        this.addform= {
          lineName: '',//线路名称
            lineType: '',//线路类型
            startType: '',//起始类型
            startAddress: '',//起运地
            endAddress: '',//目的地
            arriveType: '',//到达类型
            estimateTime: '',//预计耗时
            distance: '',//距离
            repairContent: ""
        }
      },
      contractSizeChange(row) {
        this.form.rows = row;
        this._lineConfigurePageList()
      },
      contractCurrentChange(page) {
        this.form.page = page;
        this._lineConfigurePageList()
      },

      // deleteClick(index,row){
      //   this.$confirm('确认要删除当前合同类型吗！', '提示', {
      //     confirmButtonText: '确定',
      //     cancelButtonText: '取消',
      //     type: 'warning'
      //   }).then(() => {
      //   }).catch(() => {});
      // },
      EnableClick(row) {
        this.$confirm('确认要启用当前路线吗！', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(async () => {
          let res = await lineConfigureIsEnable(row.id)
          if (res.status !== 0) return this.$message.error(res.message)
          this.$message.success(res.message)
          await this._lineConfigurePageList()
        }).catch(() => {
        });
      },
      DisableClick(row) {
        this.$confirm('确认要禁用当前线路?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(async () => {
          let res = await lineConfigureIsEnable(row.id)
          if (res.status !== 0) return this.$message.error(res.message)
          this.$message.success(res.message)
          await this._lineConfigurePageList()

        }).catch(() => {
        });
      },
      addClick() {
        this.$refs.ruleForm.validate(async (valid) => {
          // if(Object.keys(val).length === 1) valid=true;

          if (valid) {
            //水路联运数据处理
            let Object = {}
            const array = []
            this.stepList.forEach((item, index) => {
              if (item.lineType !== null && item.lineType != "") {
                let {lineType} = this.stepList[index]

                Object = {
                  childId: lineType,
                  startAddressType: this.stepList[index - 1].address_type,
                  startAddressId: this.stepList[index - 1].Address.id,
                  startAddressName: this.stepList[index - 1].Address.name,
                  endAddressType: this.stepList[index + 1].address_type,
                  endAddressId: this.stepList[index + 1].Address.id,
                  endAddressName: this.stepList[index + 1].Address.name,
                  sortOrder: index,
                  // distance: this.addform.distance,
                  // estimateTime: this.addform.estimateTime,
                  // timeUnit: this.addform.repairContent,
                }
                array.push(Object)
                console.log(Object)
              }
            })

            // 1 为添加 2 修改
            if (this.dilogNumber === 1) {
              let data = {
                ...this.addform,
                                            //如果水路联运                                          //如果委托商 二级下拉                                                                     //经销商  目的地名称不同 判断
                startAddressName: this.addform.lineType===3? array[0].startAddressName:this.addform.startType===1?this.consignorMap.get(this.addform.startAddress[1]).warehouseName: this.addform.startType===3?this.addform.startAddress.shorter_name: this.addform.startAddress.supplier_name,
                startAddressId:this.addform.lineType===3? array[0].startAddressId:this.addform.startType===1?this.addform.startAddress[1]: this.addform.startAddress.id,
                //水陆联运 通过索引1 lineType得到 起始详情位置
                startingPlace:this.addform.lineType===3?this.AddressMap.get(this.stepList[1].lineType).startingPlace :this.addform.startType===1? this.consignorMap.get(this.addform.startAddress[1]).addr  : this.addform.startAddress.address,
                startingCoordinate:this.addform.startType===1?`${this.consignorMap.get(this.addform.startAddress[1]).longitude},${this.consignorMap.get(this.addform.startAddress[1]).latitude}`: `${this.addform.startAddress.longitude},${this.addform.startAddress.latitude}`,

                endAddressName:this.addform.lineType===3? array[array.length -1].endAddressName : this.addform.arriveType===1?this.consignorMap.get(this.addform.endAddress[1]).warehouseName:this.addform.arriveType===3? this.addform.endAddress.shorter_name:this.addform.endAddress.supplier_name,
                endAddressId:this.addform.lineType===3? array[array.length -1].endAddressId : this.addform.arriveType===1? this.addform.endAddress[1]: this.addform.endAddress.id,
                startAddressType:this.addform.lineType===3? array[0].startAddressType:this.addform.startType,
                endAddressType:this.addform.lineType===3? array[array.length -1].endAddressType: this.addform.arriveType,
                                    //水陆联运 通过索引length -2 得到倒数第二 lineType 目的详情位置                                                   //判断是否是委托商 委托商为二级下拉
                deliveryPlace:this.addform.lineType===3?this.AddressMap.get(this.stepList[this.stepList.length -2].lineType).deliveryPlace : this.addform.arriveType===1? this.consignorMap.get(this.addform.endAddress[1]).addr :this.addform.endAddress.address,
                deliveryCoordinate: this.addform.arriveType===1?`${this.consignorMap.get(this.addform.endAddress[1]).longitude},${this.consignorMap.get(this.addform.endAddress[1]).latitude}`: `${this.addform.endAddress.longitude},${this.addform.endAddress.latitude}`,

                estimateTime: this.addform.estimateTime,
                timeUnit: this.addform.repairContent,
                childRelList: array
              }
              this.addLoad = true;
              let res = await lineConfigureAdd(data)
              this.addLoad = false;
              if (res.status !== 0) return this.$message.error(res.message)
              this.$message.success(res.message)
              await this._lineConfigurePageList()
              console.log(data)
              console.log("添加")
            } else {
              let {startAddress,lineType, startAddressId, endAddress, endAddressId, startType, estimateTime, arriveType, repairContent} = this.addform
              console.log(this.addform)
              console.log(typeof startAddress)
              let data = {
                ...this.addform,
                // startAddressName:lineType==3? array[0].startAddressName: startAddress.address ,
                startAddressName:lineType==3? array[0].startAddressName: startType===1?this.consignorMap.get(startAddress[1]).warehouseName: startType===3?startAddress.shorter_name: startAddress.supplier_name ,

                startAddressId: lineType==3? array[0].startAddressId:startType===1?startAddress[1]:startAddress.id,
                //水陆联运 通过索引1 lineType得到 起始详情位置
                startingPlace:lineType===3?this.AddressMap.get(this.stepList[1].lineType).startingPlace:  startType===1? this.consignorMap.get(startAddress[1]).addr  : startAddress.address,
                startingCoordinate:startType===1?`${this.consignorMap.get(startAddress[1]).longitude},${this.consignorMap.get(startAddress[1]).latitude}`: `${startAddress.longitude},${startAddress.latitude}`,

                // startAddressId: lineType==3? array[0].startAddressId: startAddress.id ,
                endAddressName:lineType==3? array[array.length -1].endAddressName: arriveType===1?this.consignorMap.get(endAddress[1]).warehouseName:arriveType===3? endAddress.shorter_name:endAddress.supplier_name,
                endAddressId:lineType==3? array[array.length -1].endAddressId: arriveType===1? endAddress[1]: endAddress.id,
                //水陆联运 通过索引length -2 得到倒数第二 lineType 目的详情位置
                deliveryPlace:lineType===3?this.AddressMap.get(this.stepList[this.stepList.length -2].lineType).deliveryPlace: arriveType===1? this.consignorMap.get(endAddress[1]).addr : endAddress.address,
                deliveryCoordinate: arriveType===1?`${this.consignorMap.get(endAddress[1]).longitude},${this.consignorMap.get(endAddress[1]).latitude}`: `${endAddress.longitude},${endAddress.latitude}`,

                startAddressType: startType,
                endAddressType: arriveType,
                estimateTime: estimateTime,
                timeUnit: repairContent,
                childRelList: array
              }
              this.addLoad = true;
              let res = await lineConfigureUpdate(data)
              this.addLoad = false;
              if (res.status !== 0) return this.$message.error(res.message)
              this.$message.success(res.message)
              await this._lineConfigurePageList()
              console.log("修改")
            }
            // this.$emit("addclose",false)
            this.dialogClose()
          } else {
            return false;
          }
        });

        // this.addflag = false
      },
      dialogClose() {
        this.addflag = false
        this.$refs.ruleForm.resetFields();
        for (const argumentsKey in this.addform) {
          this.addform[argumentsKey] = ''
        }
        this.startAddressList = []
        this.endAddressList=[]
        this.stepList = [
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
        ]
      },
      async modifyClick(row) {
        // 1 为添加 2 修改
        this.dilogNumber = 2
        this.dialogTitle = "修改线路"
        this.addflag = true

        let res = await lineConfigDetail({id:row.id})
        if (res.status !== 0) return this.$message.error(res.message)
        let {childLineList} = res.data
        const stepList = []
        childLineList.forEach((item, index) => {
          //如果为一说明只有一天 分为 三条 为奇数 1 3 5  分别补充 0 2 4 6
          stepList[parseInt(item.sortOrder)] = {
            lineType: item.id,
            startType: '',
            Address: {name: item.startAddressName, id: item.startAddressId},
          }
          stepList[parseInt(item.sortOrder) - 1] = {
            lineType: '',
            startType: [item.startAddressType.toString(), item.startAddressId],
            Address: {name: item.startAddressName, id: item.startAddressId},
            address_type: item.startAddressType,
          }
          stepList[parseInt(item.sortOrder) + 1] = {
            lineType: '',
            startType: [item.endAddressType.toString(), item.endAddressId],
            Address: {name: item.endAddressName, id: item.endAddressId},
            address_type: item.endAddressType
          }
          //回显下拉框
          index ===0 ? lineConfigListByAddr().then((value)=>{
            this.$set( stepList[parseInt(item.sortOrder)],'lineTypeList',value.data.map((item)=>{
              //使用Map存入数据
              this.AddressMap.set(item.id,item)
              return {
                lineName:item.lineName,
                lineType:item.lineType ,
                lineTypeStr:item.lineTypeStr ,
                id:item.id
              }
            }))                                                   // 去上一个的目的id
          }).catch(()=>{}): lineConfigListByAddr({startAddrId:childLineList[index-1].endAddressId}).then((value)=>{
            this.$set(stepList[parseInt(item.sortOrder)],'lineTypeList',value.data.map((item)=>{
              //使用Map存入数据
              this.AddressMap.set(item.id,item)
              return {
                lineName:item.lineName,
                lineType:item.lineType ,
                lineTypeStr:item.lineTypeStr ,
                id:item.id
              }
            }))
          }).catch(()=>{})

        })
        console.log(stepList)
        // this.$message.success(res.message)
        let {startAddressName, startAddressId, endAddressName, endAddressId,
          startAddressType, estimateTime, endAddressType, timeUnit} = row
        this.addform = {
          ...row,
          startAddress:{address: startAddressName, id: startAddressId},
          startAddressId: startAddressId,
          endAddress: {address: endAddressName, id: endAddressId},
          endAddressId: endAddressId,
          startType: startAddressType,
          estimateTime: estimateTime,
          arriveType: endAddressType,
          // repairContent:estimateTime.slice(estimateTime.indexOf("(")+1,estimateTime.indexOf(")"))
          repairContent: timeUnit
        }
        this.stepList = res.data.childLineList === null ? this.stepList : stepList
        console.log(this.addform)
        await this.radioChange(startAddressType, 1,1)
        await this.radioChange(endAddressType, 2,1)
        // this.startAddressList = startAddressType === null ? [] : await this._vehicleDeployInfoCvGetTypeInfo(startAddressType)
        // this.endAddressList = endAddressType === null ? endAddressType : await this._vehicleDeployInfoCvGetTypeInfo(endAddressType)
      },
      async radioChange(type, index,flag) {

        if (index === 1) { //起始
          this.startAddressList=[]
          // flag  不等于 1 就清空
          flag !==1? this.addform.startAddress = '' :''
          //委托商
          if (type===1){
            let res  = await vehiclePublicSelectWarehouse()
            if (res.status !==0) return this.$message.error(res.message);
            this.startAddressList=res.data;
            this.startAddressList.forEach((item,index)=>{
              this.startAddressList[index].warehouseList = item.warehouseList.map((item)=>{
                this.consignorMap.set(item.id,item)
                return{
                  id:item.id,
                  customerName:item.warehouseName
                }
              })
            })

            return
          }else if (type ===2){
            //港口
            let portRes =await supplierPublicSelectPort()
            if (portRes.status !==0) return this.$message.error(portRes.message);
            this.startAddressList = portRes.data
            return
          }
          // 经销商
          const res = await supplierPublicSelectDistributor();
          if(res.status !== 0) return this.$message.error(res.message);
          this.startAddressList=res.data

        }else if (index === 2){//到达
          this.endAddressList=[]
          //目的地
          flag !==1? this.addform.endAddress = '':''
          //委托商
          if (type===1){
            let res  = await vehiclePublicSelectWarehouse()
            if (res.status !==0) return this.$message.error(res.message);
            this.endAddressList=res.data;
            // 循环赛选数据
            this.endAddressList.forEach((item,index)=>{
              this.endAddressList[index].warehouseList = item.warehouseList.map((item)=>{
                this.consignorMap.set(item.id,item)
                return{
                  id:item.id,
                  customerName:item.warehouseName
                }
              })
            })

            return
          }else if (type ===2){   //港口
            let portRes =await supplierPublicSelectPort()
            if (portRes.status !==0) return this.$message.error(portRes.message);
            this.endAddressList = portRes.data
            return
          }
          const res = await supplierPublicSelectDistributor();
          if(res.status !== 0) return this.$message.error(res.message);
          this.endAddressList=res.data
        }
      },
      async addStep() {

        this.stepList.forEach((item, index) => {

          if (!(index % 2 == 0)) {
            if (item.lineType === '') {
              this.$message.warning("请将路线填写完整")
              throw new Error("请将路线填写完整");
            }
          } else {

          }
        })
        //用存入的id
        let res = await  lineConfigListByAddr({startAddrId:this.stepList[this.stepList.length-1].Address.id})
        this.stepList.push(
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
        )

        this.stepList[this.stepList.length-2].lineTypeList = res.data.map((item) => {

          return {
            lineName:item.lineName,
            lineType:item.lineType ,
            lineTypeStr:item.lineTypeStr ,
            id:item.id

          }
        })

      },
      clearStep() {
        if (this.stepList.length > 3) {
          this.stepList.splice(this.stepList.length - 1, 1)
          this.stepList.splice(this.stepList.length - 1, 1)
          console.log(this.stepList)
        }

      },
      async reset() {
        this.stepList = [
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
          {id:'',lineType: '', startType: '', Address: {name: "", id: ''},lineTypeList:[]},
        ]
        this.stepList.forEach((item, index) => {
          for (const itemKey in item) {
            item[itemKey] = ''
          }
        })
        let res = await  lineConfigListByAddr()
        if (res.status !==0) return this.$message.error(res.message)
        console.log(this.stepList[1].lineTypeList )
        this.stepList[1].lineTypeList = res.data.map((item) => {
          this.AddressMap.set(item.id,item)
          return {
            lineName:item.lineName,
            lineType:item.lineType ,
            lineTypeStr:item.lineTypeStr ,
            id:item.id

          }
        })
      },
      async lineTypeChange(val) {

        for (const valKey in this.addform) {

          if (valKey !== "lineName" && valKey !== "lineType") {
            this.addform[valKey] = ''
            console.log(valKey)
          }
          // this.addform[valKey]=''
        }
        let res = await  lineConfigListByAddr()
        // if (res.status !==0) return this.$message.error(res.message)
        console.log(this.stepList[1].lineTypeList )
        this.stepList[1].lineTypeList = res.data.map((item) => {
          //使用Map存入数据
          this.AddressMap.set(item.id,item)
          return {
            lineName:item.lineName,
            lineType:item.lineType ,
            lineTypeStr:item.lineTypeStr ,
            id:item.id
          }
        })
        console.log(this.stepList)
        console.log(this.AddressMap)


      },
      async lineTypeSelectChange(id,index){
       if (index ===1 ) this.stepList[index-1].Address.name = this.AddressMap.get(id).startAddressName
       if (index ===1 ) this.stepList[index-1].Address.id = this.AddressMap.get(id).startAddressId
        if (index ===1 ) this.stepList[index-1].address_type = this.AddressMap.get(id).startAddressType
        this.stepList[index+1].Address.name = this.AddressMap.get(id).endAddressName
        this.stepList[index+1].Address.id = this.AddressMap.get(id).endAddressId
        this.stepList[index+1].address_type = this.AddressMap.get(id).endAddressType
       if (index ===1) this.stepList[index-1].startType = this.AddressMap.get(id).lineName
        this.stepList[index+1].startType = this.AddressMap.get(id).lineName

        //下面是否还有选项，赋值，清零
        if(this.stepList.length - 1 >index+1){
          let res = await  lineConfigListByAddr({startAddrId:this.stepList[index+1].Address.id})
          this.stepList[index+2].lineType =''
          this.stepList[index+2].lineTypeList= res.data.map((item) => {
            return {
              lineName:item.lineName,
              lineType:item.lineType ,
              lineTypeStr:item.lineTypeStr ,
              id:item.id
            }
          })
        }


      },
      async handleItemChange(val) {
        console.log(this.$refs.areaCascader)

        console.log(val)
        let res = await vehicleDeployInfoCvGetTypeInfo(val)
        if (val.indexOf("1") > -1) {

          this.options2[0].cities = res.data.map((item) => {
            this.addressMap.set(item.id, item.address)
            return {
              value: item.id,
              label: item.address
            }
          })
        } else if (val.indexOf("2") > -1) {
          debugger
          this.options2[1].cities = res.data.map((item) => {
            this.addressMap.set(item.id, item.address)
            return {
              value: item.id,
              label: item.address
            }
          })
        } else if (val.indexOf("3") > -1) {
          this.options2[2].cities = res.data.map((item) => {
            this.addressMap.set(item.id, item.address)
            return {
              value: item.id,
              label: item.address
            }
          })
        } else if (val.indexOf("4") > -1) {
          this.options2[3].cities = res.data.map((item) => {
            this.addressMap.set(item.id, item.address)
            return {
              value: item.id,
              label: item.address
            }
          })
        }


      },
      handleChange(val, index) {
        console.log(val)
        // this.stepList[index].Address = {
        //   name: this.addressMap.get(val[1]),
        //   id: val[1]
        // }
      },
      async detailClick(row) {
        let res = await lineConfigDetail({id:row.id})
        if (res.status !== 0) return this.$message.error(res.message)
        let {childLineList} = res.data
        const stepList = []
        childLineList.forEach((item, index) => {
          stepList[parseInt(item.sortOrder)] = {
            lineType: item.id,
            startType: '',
            Address: {name: item.startAddressName, id: item.startAddressId},

          }
          stepList[parseInt(item.sortOrder) - 1] = {
            lineType: '',
            startType: [item.startAddressType.toString(), item.startAddressId],
            Address: {name: item.startAddressName, id: item.startAddressId},
            address_type: item.startAddressType,
          }
          stepList[parseInt(item.sortOrder) + 1] = {
            lineType: '',
            startType: [item.endAddressType.toString(), item.endAddressId],
            Address: {name: item.endAddressName, id: item.endAddressId},
            address_type: item.endAddressType
          }
          index ===0 ? lineConfigListByAddr().then((value)=>{
            this.$set( stepList[parseInt(item.sortOrder)],'lineTypeList',value.data.map((item)=>{
              return {
                lineName:item.lineName,
                lineType:item.lineType ,
                lineTypeStr:item.lineTypeStr ,
                id:item.id
              }
            }))
          }).catch(()=>{}): lineConfigListByAddr({startAddrId:childLineList[index-1].endAddressId}).then((value)=>{
            this.$set(stepList[parseInt(item.sortOrder)],'lineTypeList',value.data.map((item)=>{
              return {
                lineName:item.lineName,
                lineType:item.lineType ,
                lineTypeStr:item.lineTypeStr ,
                id:item.id
              }
            }))
          }).catch(()=>{})

        })

        this.detailData = res.data
        this.operationData = res.data.operateRecordList
        this.stepList = stepList
        this.detailDialogVisible = true
      }
    },
  };
</script>


<style lang="scss" scoped>
  .logisticsConfig {
    /*width:100%;*/
    padding: 20px 15px 0 25px;
    height: 100%;
    /*overflow: auto;*/
    .nav {
      /*width:100%;*/
      display: flex;

      overflow: hidden;

      .flex1 {
        flex: 1;
      }

      .el-input {
        width: 150px;
      }

      .el-select {
        width: 150px;
      }
      ::v-deep {
        label.el-form-item__label {
          font-weight: 500;
          color: #101010;
        }
      }
    }

    ::v-deep.add {
      padding: 26px 40px;

      .estimated {
        .input-with-select .el-input-group__prepend {
          background-color: #fff;
        }

        .el-select .el-input {
          width: 65px;
        }
      }

      .el-input {
        width: 310px;
      }

      .el-form-item__label {
        /*color: #060606;*/
        font-weight: 700;
      }

      .el-form-item {
        margin-bottom: 10px;

        .el-form-item__error {
          /*left: 41px;*/
          padding-top: 0px;
        }
      }

      .repair {
        padding: 10px;
        /*height: 200px;*/
        &Botem {
          display: flex;
          margin-left: 10px;
        }

        &Steps {
          margin-left: 40px;
          margin-top: 20px;

          .el-input {
            width: 137px;
          }

          .el-cascader {
            width: 59px;
          }


        }
      }
    }

    .btnContainer {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 25px;
      margin-top: 35px;

      button {
        margin: 0 15px;
      }
    }

    ::v-deep .detail {

      .line {
        width: 12px;
        height: 32px;
        background-color: rgba(51, 84, 131, 100);
        margin-right: 10px;
      }

      .line + span {
        font-size: 16px;
        color: rgba(51, 84, 131, 100);
        font-weight: 600;
      }

      width: 100%;
      padding: 10px 0 20px 20px;

      .baseInfo {
        display: flex;
        flex-direction: column;

        &Title {
          display: flex;
          align-items: flex-end;

          p {
            font-weight: 700;
            font-size: 14px;
            color: rgba(51, 136, 255, 1);
            margin-left: 10px;
          }
        }

        &Content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 20px 23px 0 23px;
          font-size: 14px;

          .center-f {
            display: flex;
          }

          .el-form-item {
            margin-bottom: 2px;

            .el-form-item__label {
              /*color: #060606;*/
              font-weight: 700;
            }
          }

          .repair {
            padding: 10px;
            /*height: 200px;*/
            &Botem {
              display: flex;
              margin-left: 10px;
            }

            &Steps {
              margin-left: 40px;
              margin-top: 20px;

              .el-input {
                width: 100px;
              }

              .el-cascader {
                width: 59px;
              }


            }
          }
        }
      }

      .operation {
        display: flex;
        flex-direction: column;

        &Title {
          display: flex;
          align-items: flex-end;

          p {
            font-weight: 700;
            font-size: 14px;
            color: rgba(51, 136, 255, 1);
            margin-left: 10px;
          }
        }

        &Table {
          width: 100%;
          margin-top: 10px;
          padding-right: 20px;
        }
      }
    }

  }

  ::v-deep {

    .el-dialog__header {
      padding: 9px 20px 9px;
      background: #335483;
    }

    .el-dialog__title {
      line-height: 24px;
      font-size: 14px;
      color: #FFFFFF;
    }

    .el-dialog__headerbtn {
      top: 9px;
    }

    .el-dialog__headerbtn .el-dialog__close {
      color: #fff;
      font-size: 25px;
    }

    .el-dialog__body {
      padding: 0;
      color: #606266;
      max-height: 75vh;
      overflow: auto;
    }


  }
</style>
