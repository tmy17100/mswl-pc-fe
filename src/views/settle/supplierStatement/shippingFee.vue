<template>
  <div class="mainContainer">
    <div class="tabs">
      <div @click="typeFun(4)" class="left" :class="{ active: planType === 4 }">公路</div>
      <div @click="typeFun(5)" style="width: 80px" :class="{ active: planType === 5 }">水路</div>
      <!--      <div-->
      <!--        style="width: 150px"-->
      <!--        @click="typeFun(11)"-->
      <!--        :class="{ active: planType === 11 }">-->
      <!--        水路（资源车）-->
      <!--      </div>-->
      <div @click="typeFun(1)" style="width: 80px" :class="{ active: planType === 1 }"> 提车费</div>
      <div @click="typeFun(7)" style="width: 140px" :class="{ active: planType === 7 }">
        公路补结算对账单
      </div>
      <div @click="typeFun(8)" style="width: 140px" class="right"
           :class="{ active: planType === 8 }">水路补结算对账单
      </div>
    </div>

    <div class="nav" v-if="planType === 4 || planType === 5 || planType === 11">
      <div class="navContainer" style="width: 240px">
        <p>对账单编号：</p>
        <el-input
          v-model="numIpt"
          size="mini"
          style="width: 150px"
          placeholder="请输入对账单编号"/>
      </div>
      <div class="navContainer" style="width: 210px">
        <p style="width: 60px">标题：</p>
        <el-input
          v-model="titleIpt"
          size="mini"
          style="width: 150px"
          placeholder="请输入标题"/>
      </div>
      <div class="navContainer" style="width: 240px">
        <p>环节：</p>
        <el-select
          v-model="type"
          filterable
          size="mini"
          style="width: 150px"
          placeholder="请选择环节">
          <el-option
            v-for="item in typeOption"
            :key="item.label"
            :label="item.label"
            :value="item.value"/>
        </el-select>
      </div>
      <div class="navContainer" style="width: 240px">
        <p>结算方式：</p>
        <el-select
          v-model="typeIpt"
          filterable
          size="mini"
          style="width: 150px"
          placeholder="请选择结算方式">
          <el-option
            v-for="item in typeIptOption"
            :key="item.label"
            :label="item.label"
            :value="item.value"/>
        </el-select>
      </div>
      <div class="navContainer" style="width: 210px">
        <p style="width: 60px">供应商：</p>
        <el-input
          v-model="companyNameNew"
          size="mini"
          style="width: 150px"
          placeholder="请输入供应商"/>
      </div>
      <div class="navContainer" style="width: 420px">
        <p style="width: 120px">对账单生成时间：</p>
        <el-date-picker
          v-model="timeIpt[0]"
          size="mini"
          style="width: 150px"
          value-format="yyyy-MM-dd"
          @change="dateChange"
          type="date"
          placeholder="开始日期"/>
        <span
          style="
            display: inline-block;
            width: 15px;
            text-align: center;
            font-size: 18px;
          "
        >-</span
        >
        <el-date-picker
          v-model="timeIpt[1]"
          size="mini"
          style="width: 150px"
          value-format="yyyy-MM-dd"
          @change="dateChange"
          type="date"
          placeholder="结束日期"/>
      </div>
      <div class="navContainer" style="width: 210px">
        <p style="width: 60px">状态：</p>
        <el-select
          v-model="stateIpt"
          filterable
          size="mini"
          style="width: 150px"
          placeholder="请选择状态">
          <el-option
            v-for="item in stateOption"
            :key="item.label"
            :label="item.label"
            :value="item.value"/>
        </el-select>
      </div>
      <div class="navContainer" style="width: 210px">
        <p style="width: 90px">对账人员：</p>
        <el-input
          v-model="reconciliator"
          size="mini"
          style="width: 150px"
          placeholder="请输入对账人员"/>
      </div>
      <div class="navBtn">
        <el-button size="small" class="searchBtn" @click="searchBtn"
        >查询
        </el-button
        >
        <el-button size="small" class="resetBtn" @click="resetBtn"
        >重置
        </el-button
        >
      </div>
    </div>
    <el-row v-if="planType === 4 || planType === 5 || planType === 11">
      <el-col
        :span="24"
        style="text-align: end; font-size: 14px !important"
        class="exportButton">
        <span @click="exportData">导出数据</span>
      </el-col>
    </el-row>
    <div
      class="content"
      v-if="planType === 4 || planType === 5 || planType === 11">
      <div class="tableContainer">
        <el-table
          v-loading="tableLoad"
          :data="TableDatas"
          style="width: 100%"
          max-height="600px"
          ref="listTable"
          border
          stripe
          :header-cell-style="{
            color: '#3B3B3B',
            'font-size': '13px',
            height: '48px',
            background: '#E8E8E8',
          }"
          :cell-style="{
            color: '#7F7F7F',
            'font-size': '13px',
            height: '52px',
          }"
          row-key="id"
          :expand-row-keys="expands"
          @selection-change="selectionDataChange">
          <el-table-column type="selection" align="center" width="50px"/>
          <el-table-column
            prop="settNo"
            label="对账单编号"
            width="160px"
            align="center"/>
          <el-table-column
            prop="title"
            label="标题"
            width="110px"
            align="center"
            show-overflow-tooltip/>
          <el-table-column prop="type" label="环节" width="130" align="center">
            <template slot-scope="scope">{{
                scope.row.type | typeFormat
              }}
            </template>
          </el-table-column>
          <el-table-column
            prop="settType"
            label="结算方式"
            align="center"
            width="150px">
            <template slot-scope="scope">{{
                scope.row.settType | settTypeFormat
              }}
            </template>
          </el-table-column>
          <el-table-column
            label="供应商"
            align="center"
            show-overflow-tooltip
            width="140">
            <div
              slot-scope="scope"
              style="
                display: flex;
                align-items: center;
                justify-content: center;
              ">
              {{ scope.row.companyNameNew }}
              <!--  判断与 原结算单位 是否相同  相同不显示 -->
              <el-tooltip
                v-if="scope.row.companyNameNew !== scope.row.companyNameOld"
                :content="`原供应商：${scope.row.companyNameOld}`"
                placement="bottom"
                effect="light">
                <img
                  v-if="scope.row.companyNameOld"
                  alt=""
                  :src="require('@/assets/images/warnning.png')"/>
              </el-tooltip>
            </div>
          </el-table-column>
          <!-- <el-table-column prop='counts' label='数量' align='center'  width="90px"/> -->
          <el-table-column
            prop="settlementPrice"
            label="结算金额（含税）"
            align="center"
            width="120px"/>
          <el-table-column
            prop="otherPrice"
            label="其他费用金额（含税）"
            align="center"
            width="150px"/>
          <el-table-column prop="taxPrice" label="合计金额（含税）" align="center" width="120px">
            <template slot-scope='scope' style='display:flex;align-items:center;justify-content:center'>
              <span>{{scope.row.settType === 1 ? scope.row.taxPrice: scope.row.taxSettPrice}}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="taxRate"
            label="税率（%）"
            align="center"
            width="90px"/>
          <el-table-column
            prop="deductAmount"
            label="抵扣费用"
            align="center"
            width="150"
            show-overflow-tooltip/>
          <el-table-column label='发票号' align='center' width='150' show-overflow-tooltip >
            <template slot-scope='scope' style='display:flex;align-items:center;justify-content:center'>
              <span>
              {{getInvoiceNo(scope.row)}}
              </span>
            </template>
          </el-table-column>
          <el-table-column label='发票时间' align='center' width='150' show-overflow-tooltip >
            <template slot-scope='scope' style='display:flex;align-items:center;justify-content:center'>
              <span>
              {{getInvoiceCreateTime(scope.row)}}
              </span>
            </template>
          </el-table-column>
          <el-table-column label='发票金额' align='center' width='150' show-overflow-tooltip >
            <template slot-scope='scope' style='display:flex;align-items:center;justify-content:center'>
              <span>
              {{getInvoicePrice(scope.row)}}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="createTime"
            label="生成时间"
            width="140"
            align="center"/>
          <!--          <el-table-column prop='noTaxPrice' label='合计不含税费用' width='120' align='center'>-->
          <!--            <template slot-scope='scope'>-->
          <!--              <div>-->
          <!--                <span v-if='scope.row.settType === 1'>{{ scope.row.noTaxPrice }}</span>-->
          <!--                <span v-else>{{ scope.row.noTaxSettPrice }}</span>-->
          <!--              </div>-->
          <!--            </template>-->
          <!--          </el-table-column>-->
          <!--          <el-table-column prop='endDate' label='已付费用' align='center'>
                      <template slot-scope='scope'>
                        &lt;!&ndash; TODO 修改字段 &ndash;&gt;
                        <span v-if='scope.row.childrenType ===100'>{{ scope.row.noTaxSettPrice }}</span>
                        <span v-else>&#45;&#45;</span>
                      </template>
                    </el-table-column>-->
          <el-table-column prop="status" label="状态" align="center">
            <div slot-scope="scope">{{ getState(scope.row.status) }}</div>
          </el-table-column>
          <el-table-column
            prop="reconciliator"
            label="对账人员"
            width="140"
            align="center"
            show-overflow-tooltip/>
          <el-table-column
            prop="remark"
            label="备注"
            width="140"
            align="center"
            show-overflow-tooltip/>
          <!--          <el-table-column prop='operateRecord.operationName' label='操作人' width='140' align='center' show-overflow-tooltip />-->
          <el-table-column label="操作" width="425" align="center" fixed="right">
            <template slot-scope="scope">
              <div>
                <div
                  style="
                    display: flex;
                    align-items: center;
                    padding-left: 10px;
                    justify-content: center;
                  ">
                  <el-tooltip
                    placement="bottom"
                    v-if="scope.row.show"
                    effect="light">
                    <div slot="content">
                      <span style="color: rgb(16, 16, 16); font-weight: 700"
                      >提示</span
                      ><br/>
                      <span
                      >预结算超出合同价，已记录到
                        <span
                          style="
                            color: rgb(58, 98, 215);
                            text-decoration: underline;
                            cursor: pointer;
                          "
                          @click="$router.push('/settle/exceedContract')"
                        >补结算管理</span
                        >
                        页面中，下次结算可以选择是否抵消当前超出费用！</span
                      >
                    </div>
                    <i
                      class="el-icon-warning"
                      style="color: red; font-size: 18px; margin-right: 5px"/>
                  </el-tooltip>
                  <el-button
                    v-has="'pc_reckoning_supplier_freight_check'"
                    v-if="scope.row.status === 0 || scope.row.status === -1"
                    size="mini"
                    class="searchBtn"
                    type="primary"
                    @click="changeClick(scope.row.id)"
                  >核对对账单
                  </el-button>
                  <el-button
                    size="mini"
                    class="searchBtn"
                    type="primary"
                    @click="detailClick(scope.row.id)"
                  >详情
                  </el-button>
                  <el-button
                    v-has="'pc_reckoning_supplier_freight_submit'"
                    v-if="scope.row.status === 0 || scope.row.status === -1"
                    size="mini"
                    type="primary"
                    @click="auditClick(scope.row.id,scope.row.reconciliator)"
                  >提交审核
                  </el-button>
                  <el-button
                    v-has="'pc_reckoning_supplier_freight_unapprove'"
                    v-if="scope.row.status === 1"
                    size="mini"
                    type="danger"
                    @click="disableClick(scope.row.id, scope.row.reconciliator)"
                  >取消审核
                  </el-button>
                  <el-button
                    v-has="'pc_reckoning_supplier_freight_sendInvoice'"
                    v-if="scope.row.status === 3"
                    size="mini"
                    type="primary"
                    @click="invoiceClick(scope.row.id,scope.row.reconciliator)"
                  >寄送发票
                  </el-button>
                  <el-button
                    v-has="'pc_reckoning_supplier_freight_confirmReceipt'"
                    v-if="scope.row.status === 5"
                    size="mini"
                    type="primary"
                    @click="invoiceReceived(scope.row)">
                    确认收票
                  </el-button>
                  <el-button
                    v-has="'pc_reckoning_supplier_freight_confirmReceipt'"
                    v-if="scope.row.status === 5"
                    size="mini"
                    type="danger"
                    @click="
                      invoiceReturn(scope.row.id, scope.row.reconciliator)
                    "
                  >退回
                  </el-button>
                  <el-button
                    v-has="'pc_reckoning_supplier_freight_del'"
                    v-if="scope.row.status === 0 || scope.row.status === -1"
                    size="mini"
                    type="info"
                    @click="deleteClick(scope.row.id, scope.row.reconciliator)"
                  >删除
                  </el-button>
                  <el-button
                    v-has="'pc_reckoning_supplier_freight_fillInInvoicet'"
                    v-if="scope.row.status === 2"
                    size="mini"
                    type="primary"
                    @click="fillInInvoice(scope.row.id,scope.row.reconciliator)"
                  >填写发票
                  </el-button>
                  <el-button
                    v-if="scope.row.status === 0"
                    size="mini"
                    type="primary"
                    @click="titleChange(scope.row.id,scope.row.reconciliator)"
                  >更改标题
                  </el-button>
                  <el-button
                    v-if="scope.row.status >= 2"
                    size="mini"
                    type="primary"
                    @click="dataPush(scope.row.id, scope.row.reconciliator)"
                  >推送
                  </el-button>
                  <el-button
                    v-if="scope.row.isSend === 1"
                    size="mini"
                    type="primary"
                    @click="cancelPush(scope.row.id)"
                  >取消推送
                  </el-button>
                  <!--                  <el-button v-if='scope.row.status === 2' size='mini' type='primary'-->
                  <!--                             @click='addContractPrice(scope.row.id)'>添加合同价-->
                  <!--                  </el-button>-->
                </div>
              </div>
              <!--              <div>-->
              <!--                <div v-if=' planType === 11 || scope.row.settType === 1 '-->
              <!--                     style='display:flex;align-items:center;padding-left: 10px;justify-content: center'>-->
              <!--                  <el-button v-has=' "pc_reckoning_supplier_freight_check" '-->
              <!--                             v-if=' scope.row.status === 0 || scope.row.status === -1 ' size='mini'-->
              <!--                             class='searchBtn'-->
              <!--                             type='primary' @click=' changeClick(scope.row.id) '>-->
              <!--                    核对对账单-->
              <!--                  </el-button>-->
              <!--                  <el-button size='mini' class='searchBtn' type='primary'-->
              <!--                             @click=' detailClick(scope.row.id) '>详情-->
              <!--                  </el-button>-->
              <!--                  <el-button v-has=' "pc_reckoning_supplier_freight_submit" '-->
              <!--                             v-if=' scope.row.status === 0 || scope.row.status === -1 ' size='mini'-->
              <!--                             type='primary'-->
              <!--                             @click=' auditClick(scope.row.id) '>提交审核-->
              <!--                  </el-button>-->
              <!--                  <el-button v-has=' "pc_reckoning_supplier_freight_unapprove" '-->
              <!--                             v-if=' scope.row.status === 1 '-->
              <!--                             size='mini' type='danger' @click=' disableClick(scope.row.id) '>取消审核-->
              <!--                  </el-button>-->
              <!--                  <el-button-->
              <!--                    v-if=' scope.row.child && scope.row.child.length && scope.row.child.length !== 0 '-->
              <!--                    size='mini' class='resetBtn' type='primary'-->
              <!--                    @click=' hiddenClick(scope.$index, scope.row) '>-->
              <!--                  </el-button>-->
              <!--                  &lt;!&ndash;                  <el-button v-if='scope.row.status===1' size='mini' class='yellow-bg'&ndash;&gt;-->
              <!--                  &lt;!&ndash;                             type='primary'>&ndash;&gt;-->
              <!--                  &lt;!&ndash;                    添加对账单&ndash;&gt;-->
              <!--                  &lt;!&ndash;                  </el-button>&ndash;&gt;-->
              <!--                  <el-button v-has=' "pc_reckoning_supplier_freight_collectionAndInvoicing" '-->
              <!--                             v-if=' scope.row.status === 3 ' size='mini' class='yellow-bg'-->
              <!--                             type='primary'-->
              <!--                             @click=' collectionClick(scope.row.id) '>催收开票-->
              <!--                  </el-button>-->
              <!--                  <el-button v-has=' "pc_reckoning_supplier_freight_del" '-->
              <!--                             v-if=' scope.row.status === 0 || scope.row.status === -1 ' size='mini'-->
              <!--                             type='info'-->
              <!--                             @click=' deleteClick(scope.row.id) '>删除-->
              <!--                  </el-button>-->
              <!--                  <el-button v-has=' "pc_reckoning_supplier_freight_fillInInvoicet" '-->
              <!--                             v-if=' scope.row.status === 2 '-->
              <!--                             size='mini' type='primary' @click=' fillInInvoice(scope.row.id) '>填写发票-->
              <!--                  </el-button>-->
              <!--                  <el-button v-has=' "pc_reckoning_supplier_freight_sendInvoice" '-->
              <!--                             v-if=' scope.row.status === 3 '-->
              <!--                             size='mini' type='primary' @click=' invoiceClick(scope.row.id) '>寄送发票-->
              <!--                  </el-button>-->
              <!--                  <el-button v-has=' "pc_reckoning_supplier_freight_confirmReceipt" '-->
              <!--                             v-if=' scope.row.status === 5 '-->
              <!--                             size='mini' type='primary' @click=' invoiceReceived(scope.row.id) '>-->
              <!--                    确认收票-->
              <!--                  </el-button>-->
              <!--                  <el-button v-has=' "pc_reckoning_supplier_freight_confirmReceipt" '-->
              <!--                             v-if=' scope.row.status === 5 '-->
              <!--                             size='mini' type='danger' @click=' invoiceReturn(scope.row.id) '>退回-->
              <!--                  </el-button>-->
              <!--                  <el-button v-if=' scope.row.status === 0 ' size='mini' type='primary'-->
              <!--                             @click=' titleChange(scope.row.id) '>更改标题-->
              <!--                  </el-button>-->
              <!--                  <el-button v-if=' scope.row.status >= 2 ' size='mini' type='primary'-->
              <!--                             @click='dataPush(scope.row.id) '>推送-->
              <!--                  </el-button>-->
              <!--                  <el-button v-if=' scope.row.isSend === 1 ' size='mini' type='primary'-->
              <!--                             @click='cancelPush(scope.row.id) '>取消推送-->
              <!--                  </el-button>-->

              <!--                </div>-->
              <!--                <span v-else>&#45;&#45;</span>-->
              <!--              </div>-->
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="paginationContainer">
        <span>共{{ total }}条</span>
        <el-pagination
          background
          :page-sizes="[50, 100, 200]"
          layout="sizes,prev, pager, next,jumper"
          :total="total"
          @size-change="contractSizeChange"
          @current-change="contractCurrentChange"
          @prev-click="contractCurrentChange"
          @next-click="contractCurrentChange"/>
      </div>
    </div>
    <el-dialog
      title="详情"
      :visible.sync="detailDialogVisible"
      :width="detailDialogWidth"
      @close="detailClose"
      center
      top="10vh">
      <div class="detail" v-loading="detailLoading">
        <el-tabs v-model="detailActiveName">
          <el-tab-pane label="基础信息" name="first">
            <div class="baseInfo">
              <div class="baseInfoContent">
                <div class="baseInfoContentItem">
                  <span class="span1">对账单编号：</span>
                  <span>{{ detailData.settNo }}</span>
                </div>
                <div class="baseInfoContentItem">
                  <span class="span1">标题：</span>
                  <span>{{ detailData.title }}</span>
                </div>
                <div class="baseInfoContentItem specialItem">
                  <div class="specialOne">
                    <span class="span1">环节：</span>
                    <!-- <span>{{detailData.customerNatureName}}</span> -->
                    <span>{{ this.planType === 4 ? '公路' : '水路' }}</span>
                  </div>
                  <div>
                    <span class="span1">供应商名称：</span>
                    <span>{{ detailData.companyNameNew }}</span>
                    <el-tooltip
                      v-if="
                        detailData.companyNameOld != detailData.companyNameNew
                      "
                      placement="bottom"
                      effect="light">
                      <div slot="content">
                        <span style="color: #999"
                        >原委托商名称：{{ detailData.companyNameOld }}</span
                        >
                      </div>
                      <i
                        class="el-icon-warning"
                        style="
                          color: red;
                          font-size: 18px;
                          margin-right: 5px;
                        "/>
                    </el-tooltip>
                  </div>
                </div>
                <div class="baseInfoContentItem">
                  <span class="span1">结算方式：</span>
                  <span>{{ detailData.settType | settTypeFormat }}</span>
                </div>
                <div class="baseInfoContentItem specialItem">
                  <div class="specialOne">
                    <span class="span1">合计含税费用：</span>
                    <span
                    >{{
                        (detailData.settType === 1
                          ? detailData.taxPrice
                          : detailData.taxSettPrice) || 0
                      }}元</span
                    >
                    <el-tooltip placement="bottom" effect="light">
                      <div slot="content">
                        <span style="color: #999">
                          结算费用:{{
                            detailData.settlementPrice || 0
                          }}元 </span
                        ><br/>
                        <span style="color: #999">
                          其他结算费用:{{ detailData.otherPrice || 0 }}元 </span
                        ><br/>
                        <span style="color: #999">
                          油价联动金额:{{ detailData.oilPrice || 0 }}元 </span
                        ><br/>
                      </div>
                      <i
                        class="el-icon-warning"
                        style="
                          color: red;
                          font-size: 18px;
                          margin-right: 5px;
                        "/>
                    </el-tooltip>
                  </div>
                  <div>
                    <span class="span1">合计不含税费用：</span>
                    <span
                    >{{
                        (detailData.settType === 1
                          ? detailData.noTaxPrice
                          : detailData.noTaxSettPrice) || 0
                      }}元</span
                    >
                  </div>
                </div>
                <!--                <div class='baseInfoContentItem specialItem'>
                                  <div class='specialOne'>
                                    <span class='span1'>实际含税费用：</span>
                                    <span>{{ detailData.taxPrice }}</span>
                                    <el-tooltip placement='bottom' effect='light'>
                                      <div slot='content'>
                                        <span style='color: #999;'>基础托运费用{{ detailData.price }}元</span><br />
                                        <span style='color: #999;'>基础其它费用{{ detailData.price }}元</span><br />
                                        <span style='color: #FF3A30'>抵扣超出合同价对账单{{ detailData.price }}元</span><br />
                                        <span style='color: #FF3A30'>暂缓开票{{ detailData.price }}元</span><br />
                                      </div>
                                      <i class='el-icon-warning'
                                         style='color: red;font-size: 18px;margin-right: 5px;' />
                                    </el-tooltip>
                                  </div>
                                  <div>
                                    <span class='span1'>实际不含税费用：</span>
                                    <span>{{ detailData.noTaxPrice }}</span>
                                  </div>
                                </div>-->
                <div class="baseInfoContentItem">
                  <span class="span1">生成对账单时间：</span>
                  <span>{{ detailData.createTime }}</span>
                </div>
                <div class="baseInfoContentItem">
                  <span class="span1">台账月汇总金额：</span>
                  <span>{{ detailData.statistics }}</span>
                </div>
              </div>
            </div>
            <div class="operation" v-if="detailData.isDeduct == 1">
              <div class="operationTitle">
                <div class="line"/>
                <span>抵扣对账单</span>
              </div>
              <div class="operationTable">
                <el-table :data="detailData.table1" border>
                  <el-table-column label="序号" align="center" type="index"/>
                  <el-table-column
                    prop="operateType"
                    label="对账单编号"
                    align="center"/>
                  <el-table-column
                    prop="operationName"
                    label="抵扣费用"
                    align="center"/>
                </el-table>
              </div>
            </div>
            <div class="baseInfo" v-if="detailData.status == 1">
              <div class="baseInfoTitle">
                <div class="line"/>
                <span>审核信息</span>
              </div>
              <div style="width: 70%">
                <steps :step-data="stepData" :step-state="stepState"/>
              </div>
            </div>
            <div class="operation">
              <div class="operationTitle">
                <div class="line"/>
                <span>操作记录</span>
              </div>
              <div class="operationTable">
                <el-table :data="operationData" border>
                  <el-table-column
                    label="操作时间"
                    align="center"
                    width="160px">
                    <div slot-scope="scope">
                      {{ getTime(scope.row.createTime) }}
                    </div>
                  </el-table-column>
                  <el-table-column
                    prop="operateType"
                    label="操作类型"
                    align="center"/>
                  <el-table-column
                    prop="operationName"
                    label="操作人"
                    align="center"/>
                  <el-table-column prop="remark" label="备注" align="center"/>
                </el-table>
              </div>
            </div>
          </el-tab-pane>
          <el-tab-pane label="结算费用" name="second">
            <div class="baseInfo">
              <!--              <div class='baseInfoContent' style='padding: 0'>-->
              <!--                <div class='baseInfoContentItem specialItem' v-if='detailData.settType !==1'>
                                <div class='specialOne'>
                                  <span class='span1'>合计含税结算金额：</span>
                                  <span>{{ sumCost(detailTable, 'taxPreparePrice') }}</span>
                                </div>
                                <div>
                                  <span class='span1'>合计不含税结算金额：</span>
                                  <span>{{ sumCost(detailTable, 'preparePrice') }}</span>
                                </div>
                              </div>
                              <div class='baseInfoContentItem specialItem' v-else>
                                <div class='specialOne'>
                                  <span class='span1'>合计含税合同金额：</span>
                                  <span>{{ sumCost(detailTable, 'taxContractPrice') }}</span>
                                </div>
                                <div>
                                  <span class='span1'>合计不含税合同金额：</span>
                                  <span>{{ sumCost(detailTable, 'contractPrice') }}</span>
                                </div>
                              </div>
                            </div>-->
              <div
                class="operationTable"
                style="margin-top: 0; padding-left: 0">
                <!--                  <div class='operationTableNav'>
                                    <span>导出数据</span>
                                  </div>-->
                <el-table
                  v-if="planType === 11"
                  :data="detailTable1"
                  v-loading="detailTable1Loading"
                  border
                  script>
                  <el-table-column
                    prop="supplierName"
                    label="供应商"
                    align="center"
                    width="200"
                    show-overflow-tooltip/>
                  <el-table-column
                    prop="batchNumber"
                    label="批次号"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    prop="waybillNo"
                    label="运单编号"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    prop="brandName"
                    label="品牌"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    prop="modelName"
                    label="型号"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    prop="carNumber"
                    label="数量"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    prop="startPortName"
                    label="起始港"
                    align="center"
                    width="150"
                    show-overflow-tooltip/>
                  <el-table-column
                    prop="deliveryPortName"
                    label="目的港"
                    align="center"
                    width="150"
                    show-overflow-tooltip/>
                  <el-table-column
                    prop="standingBookMonth"
                    label="台账月"
                    align="center"
                    width="150"
                    show-overflow-tooltip/>
                  <el-table-column
                    v-if="settlement === 1"
                    prop="taxContractPrice"
                    label="含税合同价"
                    align="center"/>
                  <el-table-column
                    v-else
                    prop="taxPreparePrice"
                    label="含税预结算价"
                    align="center"/>
                  <el-table-column
                    v-if="settlement === 1"
                    prop="contractPrice"
                    label="不含税合同价"
                    align="center"/>
                  <el-table-column
                    v-else
                    prop="preparePrice"
                    label="不含税预结算价"
                    align="center"/>
                  <el-table-column
                    prop="taxAdjustPrice"
                    label="含税调整金额"
                    align="center"
                    show-overflow-tooltip/>
                </el-table>
                <el-table
                  v-else
                  :data="detailTable1"
                  v-loading="detailTable1Loading"
                  border
                  script>
                  <el-table-column
                    prop="batchNumber"
                    label="批次号"
                    width="130"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    prop="waybillNo"
                    label="运单号"
                    width="100"
                    align="center"/>
                  <el-table-column
                    prop="frameNumber"
                    label="车架号"
                    width="130"
                    align="center"/>
                  <el-table-column
                    prop="brandName"
                    label="品牌"
                    align="center"/>
                  <el-table-column
                    prop="modelName"
                    label="型号"
                    align="center"/>
                  <el-table-column
                    prop="plannedDate"
                    label="计划日期"
                    align="center">
                    <template slot-scope="scope"
                    >{{ scope.row.plannedDate | formatTime }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="shippingDate"
                    label="发运日期"
                    align="center">
                    <template slot-scope="scope"
                    >{{ scope.row.shippingDate | formatTime }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="deliveryDate"
                    label="交车日期"
                    align="center">
                    <template slot-scope="scope"
                    >{{ scope.row.deliveryDate | formatTime }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="taxRate"
                    label="税率(%)"
                    align="center"/>
                  <el-table-column
                    v-if="settlement === 1"
                    prop="taxContractPrice"
                    label="含税合同价"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    v-else
                    prop="taxPreparePrice"
                    label="含税预结算价"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    v-if="settlement === 1"
                    prop="contractPrice"
                    label="不含税合同价"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    v-else
                    prop="preparePrice"
                    label="不含税预结算价"
                    width="130"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    prop="taxAdjustPrice"
                    label="含税调整金额"
                    align="center"
                    show-overflow-tooltip/>
                    <el-table-column
                    prop="startName"
                    label="起始地"
                    width="130"
                    align="center"
                    show-overflow-tooltip/>
                    <el-table-column
                    prop="deliveryName"
                    label="交车地"
                    width="130"
                    align="center"
                    show-overflow-tooltip/>
                </el-table>
              </div>
              <div
                class="paginationContainer"
                style="display: flex; align-items: center; padding: 10px 20px">
                <span>共{{ detailTable1Total }}条</span>
                <el-pagination
                  background
                  :page-sizes="[10, 20, 30, 40]"
                  layout="sizes,prev, pager, next,jumper"
                  :total="detailTable1Total"
                  @size-change="detailSizeChange"
                  @current-change="detailCurrentChange"
                  @prev-click="detailCurrentChange"
                  @next-click="detailCurrentChange"/>
              </div>
            </div>
          </el-tab-pane>
          <el-tab-pane label="其它结算费用" name="third">
            <div class="baseInfo">
              <!--              <div class='baseInfoContent' style='padding: 0'>
                              <div class='baseInfoContentItem specialItem'>
                                <div class='specialOne'>
                                  <span class='span1'>合计含税结算金额：</span>
                                  <span>{{ sumCost(detailTable3, 'costAmount') }}</span>
                                </div>
                                <div>
                                  <span class='span1'>合计不含税结算金额：</span>
                                  <span>{{ sumCost(detailTable3, 'excludingTaxAmount') }}</span>
                                </div>
                              </div>
                            </div>-->
              <div
                class="operationTable"
                style="margin-top: 0; padding-left: 0">
                <el-table
                  :data="detailTable2"
                  v-loading="detailTable2Loading"
                  border
                  script>
                  <el-table-column label="序号" align="center" type="index"/>
                  <el-table-column
                    prop="costNum"
                    label="费用编号"
                    align="center"/>
                  <el-table-column
                    prop="costTypeName"
                    label="费用类型"
                    align="center"/>
                  <el-table-column
                    prop="costInstruction"
                    label="费用说明"
                    align="center"/>
                  <el-table-column
                    prop="costTime"
                    label="费用时间"
                    align="center">
                    <template slot-scope="scope">{{
                        scope.row.costTime | formatTime
                      }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="taxRate"
                    label="税率(%)"
                    align="center"/>
                  <el-table-column
                    prop="costAmount"
                    label="含税价"
                    align="center"/>
                  <el-table-column
                    prop="excludingTaxAmount"
                    label="不含税价"
                    align="center"/>
                  <el-table-column prop="remark" label="说明" align="center"/>
                </el-table>
              </div>
              <div
                class="paginationContainer"
                style="display: flex; align-items: center; padding: 10px 20px">
                <span>共{{ detailTable2Total }}条</span>
                <el-pagination
                  background
                  :page-sizes="[10, 20, 30, 40]"
                  layout="sizes,prev, pager, next,jumper"
                  :total="detailTable2Total"
                  @size-change="detail2SizeChange"
                  @current-change="detail2CurrentChange"
                  @prev-click="detail2CurrentChange"
                  @next-click="detail2CurrentChange"/>
              </div>
            </div>
          </el-tab-pane>
          <el-tab-pane
            v-if="detailData.status != 0 && detailData.status != 1"
            label="开票信息"
            name="fourth">
            <div class="baseInfo">
              <!--              <div class='baseInfoContent' style='padding: 0'>
                              <div class='baseInfoContentItem'>
                                <span class='span1'>是否抵扣开票：</span>
                                <span>{{ detailData.time2 }}</span>
                              </div>
                              <div class='baseInfoContentItem'>
                                <span class='span1'>抵扣开票费用编号：</span>
                                <span>{{ detailData.time2 }}</span>
                              </div>
                              <div class='baseInfoContentItem'>
                                <span class='span1'>确认收到发票时间：</span>
                                <span>{{ detailData.time2 }}</span>
                              </div>
                              <div class='baseInfoContentItem'>
                                <div class='imgContainer'>
                                  <el-image
                                    v-for='(item,index) in detailData.img'
                                    :key='index'
                                    style='width: 100px; height: 100px;margin-right:10px; '
                                    :src='baseImgUrl + item'
                                    :preview-src-list='[baseImgUrl + item]'
                                    fit='cover' />
                                </div>
                              </div>
                              <div class='baseInfoContentItem specialItem'>
                                <div class='specialOne'>
                                  <span class='span1'>原开票金额：</span>
                                  <span>{{ detailData.customerNatureName }}</span>
                                </div>
                                <div>
                                  <span class='span1'>抵扣金额：</span>
                                  <span>{{ detailData.customerScaleName }}</span>
                                </div>
                                <div>
                                  <span class='span1'>实际开票金额：</span>
                                  <span>{{ detailData.customerScaleName }}</span>
                                </div>
                              </div>
                            </div>-->
              <div
                class="operationTable"
                style="margin-top: 0; padding-left: 0px">
                <el-table :data="infoInvoice" border script>
                  <el-table-column label="序号" align="center" type="index"/>
                  <el-table-column
                    prop="invoiceNo"
                    label="发票号码"
                    align="center"/>
                  <el-table-column
                    prop="invoiceCode"
                    label="发票代码"
                    align="center"/>
                  <el-table-column
                    prop="invoicDate"
                    label="发票日期"
                    align="center"/>
                  <el-table-column
                    prop="taxPrice"
                    label="含税金额"
                    align="center"/>
                  <el-table-column
                    prop="price"
                    label="不含税金额"
                    align="center"/>
                  <el-table-column prop="taxRate" label="税率" align="center"/>
                  <el-table-column label="开票类型" align="center">
                    <template slot-scope="scope">
                      {{ scope.row.invoiceType ? '补开票' : '正常开票' }}
                    </template>
                  </el-table-column>
                  <el-table-column prop="remark" label="备注" align="center"/>
                </el-table>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-dialog>
    <!-- 核对对账单 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="1200px"
      center
      @close="dialogClose"
      :close-on-click-modal="false">
      <div class="detail">
        <div class="baseInfo">
          <div class="baseInfoTitle">
            <div class="line"/>
            <span>基础信息</span>
          </div>
          <div class="baseInfoContent">
            <div class="baseInfoContentItem">
              <span class="span1">供应商：</span>
              <span>{{ companyData.companyNameNew }}</span>
            </div>
            <div class="baseInfoContentItem">
              <span class="span1">标题：</span>
              <span>{{ companyData.title }}</span>
            </div>
            <div class="baseInfoContentItem specialItem">
              <div class="specialOne">
                <span class="span1">合计含税费用：</span>
                <span
                >{{
                    companyData.settType === 1
                      ? companyData.taxPrice
                      : companyData.taxSettPrice || 0
                  }}元</span
                >
              </div>
              <div>
                <span class="span1">合计不含税费用：</span>
                <span
                >{{
                    companyData.settType === 1
                      ? companyData.noTaxPrice
                      : companyData.noTaxSettPrice || 0
                  }}元</span
                >
              </div>
            </div>
            <el-tabs v-model="activeName">
              <el-tab-pane label="托运费用核对" name="first">
                <!--                <div class="baseInfoContentItem">-->
                <!--                  <span class="span1">结算方式：</span>-->
                <!--                  <span>{{companyData.name}}</span>-->
                <!--                </div>-->
                <div class="baseInfoContentItem specialItem">
                  <div class="specialOne">
                    <span class="span1">合计含税结算金额：</span>
                    <span>{{ companyData.settlementPrice }}元</span>
                  </div>
                  <div>
                    <span class="span1">合计不含税结算金额：</span>
                    <span>{{ settlementPriceCalculation }}元</span>
                  </div>
                </div>
                <div class="baseInfoContentItem" style="display: flex">
                  <span class="span1">上传时间：</span>
                  <span>{{ companyData.time }}</span>
                  <span class="spanStyle" @click="download">下载</span>
                  <span class="spanStyle">
                    <el-upload
                      ref="upload"
                      class="upload-demo"
                      :disabled="uploadDis1"
                      :action="uploadUrl1"
                      :auto-upload="true"
                      :show-file-list="false"
                      :data="uploadData1"
                      :http-request="uploadHttp"
                      :on-success="planOnSuccess"
                      :before-upload="beforeUpload"
                    >重新上传
                    </el-upload>
                  </span>
                </div>
              </el-tab-pane>
              <el-tab-pane label="其它费用核对" name="second">
                <div class="baseInfoContentItem specialItem">
                  <div class="specialOne">
                    <span class="span1">其它费合计含税费用：</span>
                    <span>{{ companyData.otherPrice || 0 }}元</span>
                  </div>
                  <div>
                    <span class="span1">其它费合计不含税费用：</span>
                    <span>
                      {{
                        Number(
                          sumCost(tableData2, 'excludingTaxAmount'),
                        ).toFixed(2)
                      }}元
                    </span>
                  </div>
                </div>
              </el-tab-pane>
            </el-tabs>
          </div>
          <div class="operation">
            <div class="operationTitle">
              <div class="line"/>
              <span>{{
                  activeName === 'first' ? '异常数据' : '已选择其它费用'
                }}</span>
            </div>
            <div class="operationTable" v-if="activeName === 'first'">
              <el-table
                :data="tableData1"
                v-loading="tableLoad1"
                :row-class-name="tableRowClassName"
                border
                script>
                <el-table-column label="序号" align="center" type="index"/>
                <el-table-column
                  prop="waybillNo"
                  label="运单号"
                  align="center"/>
                <el-table-column
                  prop="frameNumber"
                  label="车架号"
                  align="center"/>
                <el-table-column
                  prop="taxRate"
                  label="税率(%)"
                  align="center"/>
                <el-table-column
                  prop="taxPrice"
                  label="含税费用"
                  align="center"/>
                <el-table-column
                  prop="neTaxPrice"
                  label="不含税费用"
                  align="center"/>
                <!--                <el-table-column prop='type' label='异常类型' align='center'>
                                  <template slot-scope='scope'>
                                    {{ scope.row.type === 1 ? '数据未找到' : scope.row.type === 2 ? '未导入数据' : '价格异常' }}
                                  </template>
                                </el-table-column>-->

                <el-table-column
                  label="环节"
                  align="center"
                  show-overflow-tooltip>
                  <template slot-scope="scope">
                    {{ planType === 4 ? '公路' : '水路' }}
                  </template>
                </el-table-column>
                <el-table-column
                  prop="remark"
                  label="说明"
                  align="center"
                  show-overflow-tooltip/>
                <el-table-column label="操作" align="center" width="170">
                  <template slot-scope="scope">
                    <div
                      v-if="scope.row.type !== 1"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        padding: 5px;
                      ">
                      <el-button
                        size="mini"
                        type="primary"
                        @click="changePriceClick(scope.$index, scope.row)"
                      >修改金额
                      </el-button>
                      <el-button
                        size="mini"
                        type="danger"
                        @click="removeClick(scope.$index, scope.row, 0)">
                        删除
                      </el-button>
                    </div>
                    <div v-else>--</div>
                  </template>
                </el-table-column>
              </el-table>
            </div>
            <div class="operationTable" v-else>
              <div class="operationTableNav">
                <span @click="exportClick">添加</span>
              </div>
              <el-table
                :data="tableData2"
                :row-class-name="tableRowClassName"
                border
                script>
                <el-table-column label="序号" align="center" type="index"/>
                <el-table-column
                  prop="costNum"
                  label="费用编号"
                  align="center"/>
                <el-table-column
                  prop="costTypeName"
                  label="费用类型"
                  align="center"/>
                <el-table-column
                  prop="costInstruction"
                  label="费用说明"
                  align="center"/>
                <el-table-column
                  prop="costTime"
                  label="费用时间"
                  align="center">
                  <template slot-scope="scope">{{
                      scope.row.costTime | formatTime
                    }}
                  </template>
                </el-table-column>
                <el-table-column
                  prop="taxRate"
                  label="税率(%)"
                  align="center"/>
                <el-table-column
                  prop="costAmount"
                  label="含税价"
                  align="center"/>
                <el-table-column
                  prop="excludingTaxAmount"
                  label="不含税价"
                  align="center"/>
                <el-table-column prop="remark" label="说明" align="center"/>
                <el-table-column label="操作" align="center" width="50px">
                  <div
                    slot-scope="scope"
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: center;
                    "
                    v-if="tableData2.length > 0">
                    <img
                      alt=""
                      :src="require('@/assets/images/u725.png')"
                      :style="'width:22px;height:22px;cursor: pointer;'"
                      @click="removeClick(scope.$index, scope.row, 1)"/>
                  </div>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
    <!-- 选择适配车型 -->
    <el-dialog
      title="选择适配车型"
      :visible.sync="carVisible"
      width="600px"
      @close="carClose"
      center
      :close-on-click-modal="false"
      top="20vh">
      <div class="carContainer">
        <div class="carContainerTitle">
          <span>已选择车型：</span>
          <div class="carContainerTitleContent">
            <div
              class="carContainerTitleContentItem"
              v-for="(item, index) in selectCar"
              @click="selectRemove(item)"
              :key="index">
              {{ item.name }}<i class="el-icon-close"/>
            </div>
          </div>
        </div>
        <div class="carContainerTitle">
          <span>选择品牌：</span>
          <div class="carContainerTitleContent">
            <div
              class="carContainerTitleContentItem"
              v-for="(item, index) in selectBrand"
              :key="index">
              <p @click="brandClick(item.id)">{{ item.name }}&nbsp;</p>
              <i class="el-icon-plus" @click="brandAdd(item)"/>
            </div>
          </div>
        </div>
        <div class="carContainerTitle">
          <span>选择型号：</span>
          <div class="carContainerTitleContent">
            <div
              class="carContainerTitleContentItem"
              v-for="(item, index) in selectModel"
              @click="modelAdd(item)"
              :key="index">
              <p>{{ item.name }}</p>
              <i class="el-icon-plus"/>
            </div>
          </div>
        </div>
        <div class="btnContainer">
          <el-button class="searchBtn" size="mini" @click="carAddClick"
          >确定
          </el-button
          >
          <el-button class="resetBtn" size="mini" @click="carClose"
          >关闭
          </el-button
          >
        </div>
      </div>
    </el-dialog>
    <el-dialog
      title="添加其它费用"
      :visible.sync="addVisible"
      width="1000px"
      @close="addClose"
      center
      :close-on-click-modal="false"
      top="20vh">
      <!-- otherDataCelect  多选表格触发联动  otherDateProps 传递已有数据用以回显   consignor-id 供应商，公司id 分页查询用 -->
      <accounts-other-add
        ref="otherAdds"
        @closeDialog="addClose"
        @addOther="getOtherData"
        :account-id="basicId"
        :consignor-id="companyData.companyId"/>
    </el-dialog>
    <el-dialog
      title="已收发票"
      :visible.sync="invoiceVisible"
      width="600px"
      @close="invoiceClose"
      center
      :close-on-click-modal="false">
      <div class="depart">
        <el-form
          :model="invoiceData"
          label-width="110px"
          :rules="rules"
          ref="ruleForm"
          size="medium">
          <div-border label="开票选择" divStyle="margin-top: 10px">
            <el-form-item
              label="收取时间："
              prop="date"
              style="margin-top: 10px">
              <el-date-picker
                v-model="invoiceData.date"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss"
                size="mini"
                placeholder="请选择收取时间"/>
            </el-form-item>
            <el-form-item label="备注：">
              <el-input
                :style="'width:100%'"
                type="textarea"
                v-model="invoiceData.remark"
                placeholder="请输入备注"
                autocomplete="off"
                size="mini"/>
            </el-form-item>
          </div-border>
          <div-border
            label="上传凭证"
            divStyle="margin-top: 10px;padding-bottom:10px;">
            <div class="imgUp">
              <div class="imgLength">
                <span>{{ invoiceData.img.length }}/5</span>
              </div>
              <el-upload
                ref="uploads"
                list-type="picture-card"
                :action="uploadUrl"
                :data="uploadData"
                :before-upload="beforeAvatarUpload"
                :on-change="uploadChange"
                :on-remove="handleRemove"
                :on-progress="progress"
                :on-success="success"
                accept="image/png, image/jpeg, image/jpeg, image/bmp, image/gif"
                :file-list="invoiceData.img"
                :limit="5">
                <div class="img-box">
                  <i class="el-icon-plus"/>
                  <span class="tips">点击上传照片</span>
                </div>
              </el-upload>
            </div>
          </div-border>
          <div class="btnContainer">
            <el-button
              size="medium"
              class="searchBtn"
              :loading="imgIsUpload"
              @click="addClick">
              确定
            </el-button>
            <el-button size="medium" class="resetBtn" @click="invoiceClose"
            >关闭
            </el-button
            >
          </div>
        </el-form>
      </div>
    </el-dialog>
    <!-- 提交审核 -->
    <el-dialog
      title="提交审核"
      :visible.sync="auditVisible"
      width="1050px"
      @close="auditClose"
      center
      :close-on-click-modal="false">
      <div class="depart">
        <el-form
          :model="auditData"
          label-width="120px"
          :rules="rules2"
          ref="ruleForm2"
          size="medium">
          <div-border
            label="开票选择"
            divStyle="margin-top: 10px;padding-top:15px;">
            <el-row>
              <el-col :span="12">
                <el-form-item
                  label="购买方名称："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.purchaserName }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="销售方名称："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.sellerName }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="购买纳税人识别号："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.purchaserDentificaNumber }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="销售纳税人识别号："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.sellerDentificaNumber }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="购买方地址："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.purchaserAddress }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="销售方地址："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.sellerAddress }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="购买方电话："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.purchaserTel }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="销售方电话："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.sellerTel }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="购买方开户行："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.purchaserBankDeposit }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="销售方开户行："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.sellerBankDeposit }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="购买方银行账号："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.purchaserBankAccount }}
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="销售方银行账号："
                  label-width="150px"
                  style="margin-bottom: 0">
                  {{ auditData.sellerBankAccount }}
                </el-form-item>
              </el-col>
            </el-row>
            <el-form-item
              label="是否开具销售清单："
              label-width="150px"
              prop="type">
              <el-radio v-model="isSalesList" :label="0">否</el-radio>
              <el-radio v-model="isSalesList" :label="1">是</el-radio>
            </el-form-item>

            <div>
              <el-row
                type="flex"
                justify="space-between"
                align="middle"
                style="margin-bottom: 10px">
                <el-col :span="12">
                  <el-button type="primary" @click="addInvoice">添加</el-button>
                </el-col>
                <el-col :span="12">
                  <div style="float: right">
                    结算数量：{{
                      auditData.settlementNum || 0
                    }}
                    剩余未结算数量：{{
                      settlementQuantityCalculation || 0
                    }}
                    其他数量：{{
                      auditData.otherNum || 0
                    }}
                    剩余其他未结算数量：{{ otherNumCalculation || 0 }}
                  </div>
                </el-col>
              </el-row>
              <div class="tableContainer">
                <el-table
                  :data="invoiceTableData"
                  style="width: 100%; margin-bottom: 10px"
                  border
                  stripe
                  :header-cell-style="headerCellStyle"
                  :cell-style="cellStyle">
                  <el-table-column label="序号" align="center" type="index"/>
                  <el-table-column
                    width="160px"
                    label="服务名称"
                    prop="serviceName"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    width="200px"
                    label="规格型号"
                    prop="specificaModel"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    label="结算数量"
                    prop="settlementNum"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    width="120p"
                    x
                    label="其它结算数量"
                    prop="otherNum"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    width="150px"
                    label="不含税金额"
                    prop="price"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    label="税率(%)"
                    prop="taxRate"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    label="含税金额"
                    prop="taxPrice"
                    align="center"
                    show-overflow-tooltip/>
                  <el-table-column
                    width="200px"
                    label="是否抵扣开票"
                    align="center"
                    show-overflow-tooltip>
                    <template slot-scope="scope">
                      {{ scope.row.isDeduct ? '是' : '否' }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    width="200px"
                    label="是否抵扣超出合同价对账单"
                    align="center"
                    show-overflow-tooltip>
                    <template slot-scope="scope">
                      {{ scope.row.isDeductionPrice ? '是' : '否' }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    width="200px"
                    label="是否暂缓开票"
                    prop="se"
                    align="center"
                    show-overflow-tooltip>
                    <template slot-scope="scope">
                      {{ scope.row.isSuspendBilling ? '是' : '否' }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    width="200px"
                    label="操作"
                    align="center"
                    fixed="right">
                    <template slot-scope="scope">
                      <el-button
                        type="warning"
                        size="small"
                        @click="editTableClick(scope.row.id)"
                      >编辑
                      </el-button>
                      <el-button
                        type="danger"
                        size="small"
                        @click="deleteTableClick(scope.row.id)">
                        删除
                      </el-button>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </div>
          </div-border>
          <div class="btnContainer">
            <el-button
              size="medium"
              class="searchBtn"
              @click="auditConfirmClick"
              :disabled="
                !(
                  settlementQuantityCalculation === 0 &&
                  otherNumCalculation === 0
                )
              ">
              确定
            </el-button>
            <el-button size="medium" class="resetBtn" @click="auditClose"
            >关闭
            </el-button
            >
          </div>
        </el-form>
      </div>
    </el-dialog>
    <el-dialog
      title="修改金额"
      :visible.sync="modifyAmountPortFlog"
      width="600px"
      center
      :close-on-click-modal="false"
      @close="modifyRemoveClick">
      <div class="modifyAmountPort">
        <div class="Basics" style="margin-top: 20px; padding: 0 20px 20px">
          <!-- <div-border label="基础信息" style="padding: 20px 20px 20px 40px">
            <div v-if="type ==='委托商港口对账单'||type ==='供应商港口对账单'">
              <div class="BasicsItem">
                <span class="span1">作业编号：</span>
                <span>{{BasicInformation.companyNameNew}}</span>
              </div>
              <div class="BasicsItem">
                <span class="span1">作业港口：</span>
                <span>{{BasicInformation.title}}</span>
              </div>
              <div class="BasicsItem">
                <span class="span1">作业类型：</span>
                <span>{{BasicInformation.title}}</span>
              </div>
              <div class="BasicsItem">
                <span class="span1">作业时间：</span>
                <span>{{BasicInformation.title}}</span>
              </div>
            </div>
            <div v-if="type ==='供应商托运费对账单'">
              <div class="BasicsItem">
                <span class="span1">运单编号：</span>
                <span>{{BasicInformation.companyNameNew}}</span>
              </div>
            </div>

            <div class="BasicsItem specialItem">
              <div class="specialOne">
                <span class="span1">批次号：</span>
                <span>{{BasicInformation.taxPrice}}</span>
              </div>
              <div>
                <span class="span1">底盘号：</span>
                <span>{{BasicInformation.noTaxPrice}}</span>
              </div>
            </div>
            <div class="BasicsItem specialItem">
              <div class="specialOne">
                <span class="span1">品牌：</span>
                <span>{{BasicInformation.taxPrice}}</span>
              </div>
              <div>
                <span class="span1">型号：</span>
                <span>{{BasicInformation.noTaxPrice}}</span>
              </div>
            </div>
          </div-border> -->
          <div-border label="金额修改" style="padding: 20px">
            <el-form
              :model="modigyData"
              label-width="110px"
              :rules="rules1"
              ref="ruleForm">
              <el-form-item label="税率：" prop="taxRate">
                <el-input
                  size="mini"
                  v-model="modigyData.taxRate"
                  placeholder="请输入税率">
                  <i slot="suffix" class="input-right">%</i>
                </el-input>
              </el-form-item>
              <el-form-item label="含税合同价：" prop="taxPrice">
                <el-input
                  size="mini"
                  v-model="modigyData.taxPrice"
                  placeholder="请输入含税合同价">
                  <i slot="suffix" class="input-right">元</i>
                </el-input>
              </el-form-item>
              <!-- <el-form-item label="税后：">{{}}元</el-form-item> -->
            </el-form>
          </div-border>
          <div style="display: flex; justify-content: center">
            <el-button class="searchBtn" size="mini" @click="modifyConfirmClick"
            >确定
            </el-button
            >
            <el-button type="info" size="mini" @click="modifyRemoveClick"
            >取消
            </el-button
            >
          </div>
        </div>
      </div>
    </el-dialog>
    <!-- 创建发票 -->
    <el-dialog
      title="创建发票"
      :visible.sync="addInvoiceVisible"
      width="950px"
      @close="addInvoiceClose"
      center
      :close-on-click-modal="false">
      <div class="depart">
        <add-invoice ref="addInvoice" @addInvoiceClose="addInvoiceClose"/>
      </div>
    </el-dialog>

    <!-- 填写发票 -->
    <invoice-information ref="invoiceInformation" @getList="accountList"/>
    <!-- 添加合同价 -->
    <add-contract-price ref="addContractPrice" @getList="accountList"/>
    <!-- 寄送发票 -->
    <send-invoice ref="sendInvoiceRef" @success="accountList"/>
    <!-- 退回 -->
    <statement-returned ref="statementReturnedRef" @success="accountList"/>
    <!-- 提车费 -->
    <warehouse-fee v-if="planType === 1"/>
    <!-- 公路补结算对账单 -->
    <shipping-fee-reimbursement-statement v-if="planType === 7"/>
    <!-- 水路补结算对账单 -->
    <shipping-fee-water-reimbursement-statement v-if="planType === 8"/>
  </div>
</template>

<script>
import steps from '@/components/steps.vue';
import divBorder from '@/components/divBorder.vue';
import accountsOtherAdd from '@/views/settle/supplier/components/accountsOtherAdd';
import invoiceInformation from '@/components/invoiceInformation';
import addInvoice from '@/views/settle/client/components/addInvoice';
import {formatDateTime, formatTime, getSessionStore} from '@/config/mUtils';
import {
  accountDelete,
  accountDetail,
  accountList,
  cancelApplyFor,
  cancellation,
  dataPush,
  changeTitle,
  deleteInvoice,
  delOther,
  getInfoInvoice,
  getInvoiceList,
  getPageListSCFI,
  getPageListSOCI,
  infoInvoice,
  receiveInvoice,
  submitAuditInvoice,
  updateAndDeleteAmount,
} from '@/service/getData';
import {baseImgUrl, baseUrl} from '@/config/env';
import {getImport} from '@/service/getIP';
import AddContractPrice from '@/components/addContractPrice';
import SendInvoice from '@/components/sendInvoice';
import StatementReturned from '@/components/statementReturned';
import WarehouseFee from '@/views/settle/supplierStatement/warehouseFee.vue';
import ShippingFeeReimbursementStatement
  from "@/views/settle/supplierStatement/components/shippingFeeReimbursementStatement.vue";
import ShippingFeeWaterReimbursementStatement
  from "@/views/settle/supplierStatement/components/shippingFeeWaterReimbursementStatement.vue";

export default {
  components: {
    ShippingFeeWaterReimbursementStatement,
    ShippingFeeReimbursementStatement,
    WarehouseFee,
    StatementReturned,
    SendInvoice,
    AddContractPrice,
    steps,
    divBorder,
    addInvoice,
    accountsOtherAdd,
    invoiceInformation,
  },
  data() {
    return {
      planType: 4, // 公路水路切换
      activeName: 'first',
      detailActiveName: 'first',
      entrustIpt: '',
      titleIpt: '',
      companyNameNew: '',
      numIpt: '',
      type: '',
      typeIpt: '',
      stateIpt: '',
      reconciliator: '',
      timeIpt: ['', ''],
      stateOption: [
        {
          value: '',
          label: '全部',
        },
        {
          value: 0,
          label: '待提交审核',
        },
        {
          value: 1,
          label: '审核对账单中',
        },
        {
          value: 2,
          label: '系统开票中',
        },
        {
          value: 3,
          label: '填写快递单号',
        },
        {
          value: 4,
          label: '已收款',
        },
        {
          value: -1,
          label: '审核未通过',
        },
        {
          value: -2,
          label: '系统开票失败',
        },
        {
          value: -10,
          label: '已取消',
        },
      ],
      typeIptOption: [
        {
          label: '合同价',
          value: '1',
        },
        {
          label: '预结算价',
          value: '2',
        },
        {
          label: '合并价格',
          value: '3',
        },
      ],
      typeOption: [
        {
          value: '',
          label: '全部',
        },
        {
          value: 1,
          label: '委托商运费',
        },
        {
          value: 2,
          label: '委托商港口费',
        },
        {
          value: 3,
          label: '暂无',
        },
        {
          value: 4,
          label: '公路供应商托运费',
        },
        {
          value: 5,
          label: '水路供应商运费',
        },
        {
          value: 6,
          label: '港口供应商操作费',
        },
        {
          value: 7,
          label: '港口供应商燃油费',
        },
        {
          value: 8,
          label: '港口堆存费',
        },
        {
          value: 9,
          label: '提车费',
        },
        {
          value: 13,
          label: '港口库房委托商结算',
        },
        {
          value: 14,
          label: '港口库房供应商结算(库房)',
        },
        {
          value: 15,
          label: '港口库房供应商结算(港口)',
        },
        {
          value: 17,
          label: '其他费用',
        },
      ],
      page: 1,
      size: 50,
      total: 0,
      tableLoad: false,
      TableDatas: [],
      detailDialogVisible: false,
      detailDialogWidth: '1050px',
      detailTable: [{price: 12}],
      detailTable4: [{price: 12}],
      detailTable3: [{price: 12}],
      detailData: {
        table1: [],
        img: [],
      },
      baseImgUrl: `${baseImgUrl}/`,
      operationData: [],
      dialogVisible: false,
      dialogTitle: '',
      nameOption: [],
      payOption: [],
      addressOption: [],
      uploadData: {fileType: '1'},
      tableData1: [],
      tableData2: [],
      tableData3: [],
      tableData4: [],
      companyData: {},
      invoiceData: {img: []},
      rules: {
        date: [
          {
            required: true,
            message: '请选择收取时间',
            trigger: 'change',
          },
        ],
      },
      carVisible: false,
      selectedCar: [],
      selectCar: [],
      brands: [],
      models: [],
      brands2: [],
      models2: [],
      selectBrand: [],
      selectModel: [],
      allCar: [],
      allModel: [],
      expands: [],
      addVisible: false,
      invoiceVisible: false,
      auditVisible: false,
      modifyAmountPortFlog: false, // 修改金额弹窗显示
      auditData: {},
      rules2: {
        isSalesList: [
          {
            required: true,
            message: '请选择是否开具销售清单',
            trigger: 'change',
          },
        ],
      },
      stepData: [],
      numOption: [
        {
          label: 'D31835138135135',
          value: '1',
        },
        {
          label: 'D31835138135135',
          value: '2',
        },
        {
          label: 'D31835138135135',
          value: '3',
        },
        {
          label: 'D31835138135135',
          value: '4',
        },
      ],
      uploadUrl: '',
      imgIsUpload: false,

      // 修改金额
      modigyData: {
        taxRate: '',
        taxPrice: '',
      },
      reviseIndex: 0,
      reviseData: [],
      rules1: {
        taxRate: {
          required: true,
          message: '请输入税率',
          trigger: 'blur',
        },
        taxPrice: {
          required: true,
          message: '请输入含税合同价',
          trigger: 'blur',
        },
      },
      headerCellStyle: {
        color: '#3B3B3B',
        'font-size': '13px',
        height: '48px',
        background: '#E8E8E8',
      },
      cellStyle: {
        color: '#7F7F7F',
        'font-size': '13px',
        height: '52px',
      },
      basicId: 0,
      companyId: '', // 公司 id
      settlement: 1, // 结算方式 1：合同价 2：预结算价
      uploadDis1: false, // 批量导入状态
      uploadUrl1: '', // 托运费用核对导入
      // 托运费用核对导入
      uploadData1: {
        mFile: '', // 托运费用核对导入
      },
      tableLoad1: false,
      addInvoiceVisible: false,
      invoiceTableData: [], // 发票数据
      isSalesList: 0, // 是否开具销售清单,
      detailLoading: false, // 详情 loading
      detailTable1: [],
      detailTable1Loading: false,
      detailTable1Total: 0,
      detailTable1Size: 10,
      detailTable1Page: 1,
      detailTable2: [],
      detailTable2Loading: false,
      detailTable2Total: 0,
      detailTable2Size: 10,
      detailTable2Page: 1,
      infoInvoice: [], // 详情 开票信息
      checkTableData: [], // 列表选中数据
    };
  },
  watch: {
    detailActiveName(val) {
      if (val === 'second') {
        this.getPageListSCFI();
      } else if (val === 'third') {
        this.getPageListSOCI();
      }
    },
  },
  computed: {
    getCompany() {
      return this.planType === 4 ? '公路' : '水路';
    },
    stepState() {
      return function (state) {
        switch (state) {
          case '':
            return 'wait';
          case 'success':
            return 'success';
          case 'failure':
            return 'error';
        }
      };
    },
    getState() {
      return function (state) {
        switch (state) {
          case 0:
            return '待提交审核';
          case 1:
            return '审核对账单中';
          case 2:
            return '系统开票中';
          case 3:
            return '填写快递单号';
          case 4:
            return '已收款';
          case 5:
            return '发票寄送中';
          case 6:
            return '待财务审核';
          case 7:
            return '待提交开票';
          case 8:
            return '待打印发票';
          case 9:
            return '待财务核销';
          case 10:
            return '待复核确认';
          case 11:
            return '待财务确认';
          case 12:
            return '已完成';
          case -1:
            return '审核未通过';
          case -2:
            return '系统开票失败';
          case -10:
            return '已取消';
        }
      };
    },
    getTime() {
      return function (time) {
        return formatDateTime(time, 'yyyy年mm月dd日 hh:ii:ss');
      };
    },
    /**
     *计算合计
     * @param tableData 表格数据
     * @param field 字段名
     * @returns {function(*, *): number}
     */
    sumCost(tableData, field) {
      return function (tableData, field) {
        let sum = 0;
        tableData
          ? tableData.forEach(item => {
            sum += parseFloat(item[field]);
          })
          : 0;
        return sum;
      };
    },
    settlementPriceCalculation() {
      return this.companyData.settlementPrice
        ? (
          this.companyData.settlementPrice -
          (this.companyData.settlementPrice * this.companyData.taxRate) / 100
        ).toFixed(2)
        : 0;
    },
    otherFeeCalculation() {
      return this.companyData.otherPrice
        ? (
          this.companyData.otherPrice -
          (this.companyData.otherPrice * this.companyData.taxRate) / 100
        ).toFixed(2)
        : 0;
    },
    settlementQuantityCalculation() {
      let returnStr = this.auditData.settlementNum;
      this.invoiceTableData.forEach(res => {
        if (res.settlementNum) {
          returnStr -= res.settlementNum;
        }
      });
      this.settlementNum = returnStr;
      return returnStr;
    },
    otherNumCalculation() {
      let returnStr = this.auditData.otherNum;
      this.invoiceTableData.forEach(res => {
        if (res.otherNum) {
          returnStr -= res.otherNum;
        }
      });
      this.otherNum = returnStr;
      return returnStr;
    },
  },
  filters: {
    prepareTypeFormat(value) {
      switch (value) {
        case 1:
          return '固定';
        case 2:
          return '比例';
      }
    },
    typeFormat(value) {
      switch (value) {
        case 1:
          return '委托商运费';
        case 2:
          return '委托商港口费';
        case 3:
          return '暂无';
        case 4:
          return '公路供应商托运费';
        case 5:
          return '水路供应商运费';
        case 6:
          return '港口供应商操作费';
        case 7:
          return '港口供应商燃油费';
        case 8:
          return '港口堆存费';
        case 9:
          return '提车费';
        case 13:
          return '港口库房委商结算';
        case 14:
          return '港口库房供应商结算(库房)';
        case 15:
          return '港口库房供应商结算(港口)';
      }
    },
    settTypeFormat(value) {
      switch (value) {
        case 1:
          return '合同价';
        case 2:
          return '预结算价';
        case 3:
          return '合并价格';
      }
    },
    isReconciliationFormat(value) {
      switch (value) {
        case 1:
          return '否';
        case 2:
          return '是';
      }
    },
    workTypeFormat(value) {
      switch (value) {
        case 1:
          return '装船';
        case 2:
          return '卸船';
        case 3:
          return '过驳';
      }
    },
    formatTime(val) {
      if (val) {
        return formatTime(val, 'yyyy-mm-dd');
      }
      return '';
    },
  },
  mounted() {
    // this.accountList();
    this.uploadUrl1 = getImport(
      '/platform/customer/account/checkAccountStatement',
    );
  },
  methods: {
    //获取发票号
    getInvoiceNo(row){
      if(row.invoiceManageList !== null){
        return row.invoiceManageList.map(item =>item.invoiceNo).join(',')
      }else {
        return ''
      }
    },
    //获取发票时间
    getInvoiceCreateTime(row){
      if(row.invoiceManageList !== null){
        return row.invoiceManageList.map(item =>item.createTime).join(',')
      }else {
        return ''
      }
    },
    //获取发票金额
    getInvoicePrice(row){
      if(row.invoiceManageList !== null){
        return row.invoiceManageList.map(item =>item.taxPrice).join(',')
      }else {
        return ''
      }
    },
    cancelPush(id) {
      this.$confirm('确定要取消推送当前数据吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          const {status, message} = await cancellation({id});
          if (status !== 0) return this.$message.warning(message);
          this.$message.success(message);
          await this.accountList();
        })
        .catch(() => {
        });
    },
    dataPush(id, reconciliator) {
      this.$confirm('确定要推送当前数据吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          const {status, message} = await dataPush(id, reconciliator);
          if (status !== 0) return this.$message.warning(message);
          this.$message.success(message);
          await this.accountList();
        })
        .catch(() => {
        });
    },
    // 公路 —— 水路切换
    typeFun(val) {
      this.planType = val;
      //this.accountList();
    },
    // 获取公路数据
    async accountList() {
      const obj = {
        type: this.planType, // 供应商托运费对账单 公路：4 水路：5
        settNo: this.numIpt,
        title: this.titleIpt,
        companyName: this.companyNameNew,
        // companyName:this.entrustIpt,
        startTime: this.timeIpt[0] ? this.timeIpt[0] : '',
        endTime: this.timeIpt[1] ? this.timeIpt[1] : '',
        settType: this.typeIpt,
        status: this.stateIpt,
        page: this.page,
        rows: this.size,
      };
      this.tableLoad = true;
      const res = await accountList(obj);
      this.tableLoad = false;
      if (res.status !== 0) {
        this.$message.error(res.message);
        return;
      }
      this.total = res.data.total;
      this.TableDatas = res.data.records;
      this.TableDatas.forEach(item => {
        item.child = [];
      });
    },
    compareDate(d1, d2) {
      return new Date(d1.replace(/-/g, '/')) > new Date(d2.replace(/-/g, '/'));
    },
    // 结束时间
    dateChange(val) {
      if (
        this.timeIpt[1] &&
        this.timeIpt[0] &&
        this.compareDate(this.timeIpt[0], this.timeIpt[1])
      ) {
        if (val == this.timeIpt[1]) this.timeIpt[1] = '';
        if (val == this.timeIpt[0]) this.timeIpt[0] = '';
        this.$forceUpdate();
        this.$message.warning('结束日期必须大于开始日期！');
      }
    },
    // 主页面条数
    contractSizeChange(sizes) {
      this.size = sizes;
      this.accountList();
    },
    // 主页面页数
    contractCurrentChange(page) {
      this.page = page;
      this.accountList();
    },
    detailClose() {
      this.detailDialogVisible = false;
      this.detailActiveName = 'first';
    },
    dialogClose() {
      this.dialogVisible = false;
      this.tableData1 = [];
      this.tableData2 = [];
      this.activeName = 'first';
      this.accountList();
    },
    bjDate(date, date1) {
      const time1 = new Date(date);
      const time2 = new Date(date1);
      // 减小于0 date<date1
      return time1.getTime() - time2.getTime() < 0;
    },
    addClick() {
      this.$refs.ruleForm.validate(async valid => {
        if (valid) {
          this.imgIsUpload = true;
          this.imgIsUpload = false;
          this.invoiceVisible = false;
        } else {
          return false;
        }
      });
    },
    nameChange() {
    },
    carClick() {
      this.carVisible = true;
      this.selectCar = [...this.selectedCar];
      this.brands = [...this.brands2];
      this.models = [...this.models2];
    },
    selectRemove(item) {
      this.selectCar.splice(this.selectCar.indexOf(item), 1);
      if (this.brands.indexOf(item) !== -1) {
        this.brands.splice(this.brands.indexOf(item), 1);
      } else {
        this.models.splice(this.models.indexOf(item), 1);
      }
    },
    brandAdd(item) {
      if (this.selectCar.indexOf(item) !== -1)
        return this.$message.warning('已选择该品牌！');
      let arr = [];
      for (let i = 0; i < this.allCar.length; i++) {
        if (this.allCar[i].id === item.id) {
          arr = this.allCar[i].carModel;
          break;
        }
      }
      for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < this.selectCar.length; j++) {
          if (arr[i].id === this.selectCar[j].id) {
            this.selectCar.splice(j, 1);
            j--;
          }
        }
      }
      this.selectCar.push(item);
      this.brands.push(item);
    },
    async addClose() {
      this.addVisible = false;
    },
    modelAdd(item) {
      for (let i = 0; i < this.selectCar.length; i++) {
        if (this.selectCar[i].id === item.brandId) {
          return this.$message.warning('上方已选择该品牌的全部车型！');
        }
        if (this.selectCar[i].id === item.id)
          return this.$message.warning('已选择该车型！');
      }
      this.selectCar.push(item);
      this.models.push(item);
    },
    carAddClick() {
      this.carVisible = false;
      this.selectedCar = [...this.selectCar];
      this.brands2 = [...this.brands];
      this.models2 = [...this.models];
    },
    tableRowClassName({row}) {
      if (row.price1 !== row.price2) return 'ui-warning-row';
      return '';
    },
    exportClick() {
      this.addVisible = true;
      // 调用子组件 分页查询
      this.$nextTick(() => {
        this.$refs.otherAdds._othercostGetAllByCompanyId();
      });
    },
    async getOtherData() {
      this.addVisible = false;
      const {status, message, data} = await getPageListSOCI({
        id: this.basicId,
        page: 1,
        rows: 10,
      });
      if (status !== 0) return this.$message.warning(message);
      this.tableData2 = data ? data.records : [];
    },
    removeClick(index, val, type) {
      this.$confirm('确定要删除当前数据吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          if (type) {
            const {status, message} = await delOther({
              accountId: this.basicId,
              otherCostId: val.id,
            });
            if (status !== 0) return this.$message.warning(message);
            this.$message.success(message);
            await this.getOtherData();
          } else {
            const obj = {
              ...val,
              flag: this.planType,
              operateType: 'delete',
            };
            const res = await updateAndDeleteAmount(obj);
            if (res.status !== 0) return this.$message.error(res.message);
            this.$message.success(res.message);
            this.tableData1.splice(index, 1);
            const {data} = await accountDetail(this.basicId);
            this.companyData = data;
          }
        })
        .catch(() => {
        });
    },
    addTableClick(index, val) {
      if (val) {
        this.tableData2.push(this.tableData4[index]);
        this.tableData4.splice(index, 1);
      } else {
        this.tableData1.push(this.tableData3[index]);
        this.tableData3.splice(index, 1);
      }
    },
    changePriceClick(index, val) {
      const numReg = new RegExp(/^\d+(\.\d+)?$/);
      this.$prompt('请输入修改金额', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputErrorMessage: '请输入修改金额',
        inputValidator: value => {
          if (!value) return '请输入修改金额';
          if (!numReg.test(value)) return '请输入修改金额（仅非负数字）';
        },
        beforeClose: async (action, instance, done) => {
          if (action === 'cancel') {
            done();
            return;
          }
          val.taxPrice = instance.inputValue;
          let obj = {
            ...val,
            flag: this.planType,
            operateType: 'update',
          };
          const {status, message} = await updateAndDeleteAmount(obj);
          if (status !== 0) return this.$message.warning(message);
          this.$message.success(message);
          done();
        },
      });
    },
    carClose() {
      this.carVisible = false;
    },
    brandClick(id) {
      for (let i = 0; i < this.allCar.length; i++) {
        if (this.allCar[i].id === id) {
          this.selectModel = this.allCar[i].carModel.map(item => ({
            id: item.id,
            name: item.brand_name,
            brandId: item.brand_id,
          }));
          break;
        }
      }
    },
    deleteClick(id, reconciliator) {
      this.$confirm('确认删除当前对账单吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          const {status, message} = await accountDelete(id, reconciliator);
          if (status === 0) {
            this.$message.success(message);
            this.searchBtn();
          } else {
            this.$message.error(message);
          }
        })
        .catch(() => {
        });
    },
    collectionClick() {
      this.$confirm('确认要催收开票吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
        })
        .catch(() => {
        });
    },
    hiddenClick(index, row) {
      this.TableDatas[index].tableShow = !this.TableDatas[index].tableShow;
      Array.prototype.remove = function (val) {
        const index = this.indexOf(val);
        if (index > -1) {
          this.splice(index, 1);
        }
      };
      if (this.expands.indexOf(row.id) < 0) {
        this.expands.push(row.id);
      } else {
        this.expands.remove(row.id);
      }
    },
    disableClick(id, reconciliator) {
      this.$confirm('确认要取消审核申请吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          console.log(1);
          const {status, message} = await cancelApplyFor(id, reconciliator);
          if (status !== 0) return this.$message.warning(message);
          this.$message.success(message);
          await this.accountList();
        })
        .catch(() => {
        });
    },
    async detailClick(id) {
      this.detailDialogVisible = true;
      this.detailLoading = true;
      const res = await accountDetail(id);
      this.detailLoading = false;
      if (res.status !== 0) return this.$message.warning(res.message);
      if (res.data.auditRecordList) {
        this.stepData = [];
        // 审核信息数据
        res.data.auditRecordList.forEach(res => {
          const str = this.strFormat(res.status);
          const state =
            res.status == 3 ? 'failure' : res.status == 2 ? 'success' : '';
          this.stepData.push({
            title: res.auditorName + str,
            time: res.createTime,
            state,
            remark: res.opinion,
          });
        });
      }
      this.settlement = res.data.settType;
      this.basicId = id;
      this.detailData = res.data;
      this.operationData = res.data.operateRecordList;
      this.getInfoInvoice(id);
    },
    async getInfoInvoice(id) {
      const {status, data, message} = await getInfoInvoice(id);
      if (status !== 0) return this.$message.warning(message);
      this.infoInvoice = data;
    },
    invoiceClose() {
      this.invoiceVisible = false;
      this.$refs.ruleForm.resetFields();
    },
    invoiceClick(id,reconciliator) {
      this.$refs.sendInvoiceRef.invoiceOpen(id,reconciliator);
    },
    async changeClick(id) {
      const {status, data, message} = await accountDetail(id);
      if (status !== 0) return this.$message.error(message);
      this.basicId = id;
      this.companyId = data.companyId;
      this.dialogTitle = '核对对账单';
      this.dialogVisible = true;
      this.settlement = data.settType;
      this.companyData = data;
      await this.getOtherData();
    },
    searchBtn() {
      this.page = 1;
      this.accountList();
    },
    resetBtn() {
      this.numIpt = '';
      this.titleIpt = '';
      this.companyNameNew = '';
      this.typeIpt = '';
      this.type = '';
      this.reconciliator = '';
      this.stateIpt = '';
      this.timeIpt = ['', ''];
    },
    async auditClick(id,reconciliator) {
      this.basicId = id;
      this.reconciliator = reconciliator
      this.$confirm('确认提交审核么？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          const {status, message} = await submitAuditInvoice({
            id: this.basicId,
            isDetailedList: this.isSalesList,
            type: this.planType,
            reconciliator: this.reconciliator,
          });
          if (status !== 0) this.$message.warning(message);
          this.$message.success(message);
          await this.accountList();
        })
        .catch(() => {
        });
    },
    auditClose() {
      this.auditVisible = false;
      this.$refs.ruleForm2.resetFields();
    },
    auditConfirmClick() {
      this.auditData.isSalesList = this.isSalesList;
      this.$refs.ruleForm2.validate(async valid => {
        if (valid) {
          const {status, message} = await submitAuditInvoice({
            id: this.basicId,
            isDetailedList: this.isSalesList,
          });
          if (status === 0) {
            this.$message.success(message);
            this.auditVisible = false;
            this.$refs.ruleForm2.resetFields();
            await this.accountList();
          } else {
            this.$message.warning(message);
          }
        } else {
          return false;
        }
      });
    },
    numChange(index) {
      this.auditData.table[index].max = 123;
      this.auditData.table[index].price = 456;
    },
    addCl() {
      this.auditData.table.push({num: ''});
    },
    addCl2() {
      this.auditData.table2.push({price: ''});
    },
    numRemoveClick(index) {
      this.auditData.table.splice(index, 1);
    },
    invoiceRemoveClick(index) {
      this.auditData.table2.splice(index, 1);
    },
    beforeAvatarUpload(file) {
      const TypeArr = [
        'image/jpeg',
        'image/png',
        'image/bmp',
        'image/gif',
        'image/jpg',
      ];
      const isJPG = TypeArr.includes(file.type);
      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isJPG) this.$message.error('上传图片只能为jpg/png/jpeg/bmp/gif格式');
      if (!isLt10M) this.$message.error('上传图片大小不能超过 10MB');
      return isJPG && isLt10M;
    },
    uploadChange(file, fileList) {
      this.invoiceData.img = fileList;
      if (Object.keys(file).includes('response')) {
        if (file.response.status !== 0) {
          this.invoiceData.img.splice(this.invoiceData.img.indexOf(file), 1);
        }
      }
    },
    handleRemove(file, fileList) {
      this.invoiceData.img = fileList;
    },
    progress() {
      this.imgIsUpload = true;
    },
    success(res) {
      if (res.status !== 0) this.$message.error('该图片上传失败！');
      this.$message.success(res.message);
      this.imgIsUpload = false;
    },
    /**
     * 修改金额，确定
     * @param value 子组件插槽传递的数据
     */
    modifyConfirmClick(value) {
      // this.$refs.modifyAmountPort.$refs.ruleForm.validate(valid =>{
      //   if (valid){}else {}
      // })
      this.$refs.ruleForm.validate(valid => {
        if (valid) {
          console.log(this.modigyData, this.reviseIndex);
          this.tableData1[this.reviseIndex].taxRate = this.modigyData.taxRate;
          this.tableData1[this.reviseIndex].taxContractPrice =
            this.modigyData.taxPrice;
          this.tableData1[this.reviseIndex].contractPrice =
            (this.modigyData.taxPrice * (100 - this.modigyData.taxRate)) / 100;
          this.modifyRemoveClick();
        } else {
        }
      });
    },
    // 修改金额，窗口关闭 ，清除数据
    modifyRemoveClick() {
      // this.$refs.modifyAmountPort.$refs.ruleForm.resetFields();
      // for (let modigyDataKey in this.$refs.modifyAmountPort.modigyData) {
      //   this.$refs.modifyAmountPort.modigyData[modigyDataKey] = ''
      // }
      this.$refs.ruleForm.resetFields();
      for (const modigyDataKey in this.modigyData) {
        this.modigyData[modigyDataKey] = '';
      }
      this.modifyAmountPortFlog = false;
    },
    //

    //模板下载
    download() {
      window.location.href = '/file/供应商托运费核对.xlsx';
    },
    beforeUpload(file) {
      this.tableLoad1 = true;
      this.uploadDis1 = true;
      if (
        file.name.split('.')[file.name.split('.').length - 1] == 'xls' ||
        file.name.split('.')[file.name.split('.').length - 1] == 'xlsx'
      ) {
        this.uploadData.mFile = file.name;
      } else {
        this.uploadDis1 = false;
        this.tableLoad1 = false;
        this.$message.error('请选择excel文件导入！！！');
        return false;
      }
    },
    uploadHttp(content) {
      let formData = new FormData();
      formData.append('file', content.file, content.file.name);
      console.log(content);
      console.log(formData);
      let that = this;
      this.$axios({
        method: 'post',
        url: content.action + '&id=' + that.basicId,
        timeout: 600 * 1000,
        data: formData,
        headers: {'content-type': 'multipart/form-data'},
      })
        .then(res => {
          this.uploadDis1 = false;
          this.tableLoad1 = false;
          this.$alert(res.data.message, '提示', {
            confirmButtonText: '关闭',
            callback: async () => {
              this.tableData1 = res.data.data;
            },
          });
          // that._transportPlanCvPageList()
        })
        .catch(error => {
          if (error.response) {
            that.$message.error(
              '配时文件上传失败(' +
              error.response.status +
              ')，' +
              error.response.data,
            );
            console.log(
              '配时文件上传失败(' +
              error.response.status +
              ')，' +
              error.response.data,
            );
          } else if (error.request) {
            that.$message.error('配时文件上传失败，服务器端无响应');
            console.log('配时文件上传失败，服务器端无响应');
          } else {
            that.$message.error('配时文件上传失败，请求封装失败');
            console.log('配时文件上传失败，请求封装失败');
          }
          this.uploadDis1 = false;
          this.tableLoad1 = false;
        });
    },
    /**
     * 核对对账单 导入 成功函数
     * @param res 上传成功回调
     */
    planOnSuccess(res) {
      this.uploadDis1 = false;
      this.tableLoad1 = false;
      if (res.status !== 0) return this.$message.error(res.message);
      this.$message.success(res.message);
      // this._transportPlanCvPageList()
      // this.TableDatas = res.data;
      this.$forceUpdate();
    },
    // 获取发票数据
    async getInvoiceList(id) {
      const {data, status, message} = await getInvoiceList(id);
      if (status === 0) {
        this.invoiceTableData = data;
      } else {
        this.$message.warning(message);
      }
    },
    addInvoice() {
      this.addInvoiceVisible = true;
      this.$nextTick(() => {
        this.$refs.addInvoice.invoiceData.basicId = this.basicId;
        this.$refs.addInvoice.settlementNum = this.settlementNum;
        this.$refs.addInvoice.otherNum = this.otherNum;
        this.$refs.addInvoice.addOrEdit = 'add';
        this.$refs.addInvoice.getServiceName();
        // this.$refs.addInvoice.settlementNum = this.settlementQuantityCalculation()
      });
    },
    addInvoiceClose(type) {
      if (type === 'confirm') {
        this.getInvoiceList(this.basicId);
      }
      this.addInvoiceVisible = false;
      // this.$refs.ruleForm.resetFields();
    },
    async editTableClick(id) {
      const {data, status, message} = await infoInvoice(id);
      if (status === 0) {
        this.addInvoiceVisible = true;
        this.$nextTick(() => {
          this.$refs.addInvoice.invoiceData = data;
          this.$refs.addInvoice.settlementNum =
            this.settlementNum + data.settlementNum;
          this.$refs.addInvoice.otherNum = this.otherNum;
          this.$refs.addInvoice.addOrEdit = 'edit';
          this.$refs.addInvoice.getServiceName();
        });
      } else {
        this.$message.warning(message);
      }
    },
    deleteTableClick(id) {
      this.$confirm('确认删除当前发票吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          const res = await deleteInvoice(id);
          if (res.status === 0) {
            this.$message.success(res.message);
            await this.getInvoiceList(this.basicId);
          } else {
            this.$message.error(res.message);
          }
        })
        .catch(() => {
        });
      this.invoiceTableData.splice(index, 1);
    },
    // 结算费用条数
    detailSizeChange(size) {
      this.detailTable1Size = size;
      this.getPageListSCFI();
    },
    // 结算费用页数
    detailCurrentChange(page) {
      this.detailTable1Page = page;
      this.getPageListSCFI();
    },
    // 其他结算费用条数
    detail2SizeChange(size) {
      this.detailTable2Size = size;
      this.getPageListSOCI();
    },
    // 其他结算费用页数
    detail2CurrentChange(page) {
      this.detailTable2Page = page;
      this.getPageListSOCI();
    },
    async getPageListSCFI() {
      this.detailTable1Loading = true;
      const {status, message, data} = await getPageListSCFI({
        id: this.basicId,
        page: this.detailTable1Page,
        rows: this.detailTable1Size,
        type: this.planType,
      });
      this.detailTable1Loading = false;
      if (status !== 0) return this.$message.warning(message);
      this.detailTable1 = data ? data.records : [];
      this.detailTable1Total = data ? data.total : 0;
    },
    async getPageListSOCI() {
      this.detailTable2Loading = true;
      const {status, message, data} = await getPageListSOCI({
        id: this.basicId,
        page: this.detailTable2Page,
        rows: this.detailTable2Size,
      });
      this.detailTable2Loading = false;
      if (status !== 0) return this.$message.warning(message);
      this.detailTable2 = data ? data.records : [];
      this.detailTable2Total = data ? data.total : 0;
    },
    // 格式化审核信息状态
    strFormat(val) {
      let returnStr = '';
      switch (val) {
        case 0:
          returnStr = ' 重新发起';
          break;
        case 1:
          returnStr = ' 发起';
          break;
        case 2:
          returnStr = ' 同意';
          break;
        case 3:
          returnStr = ' 拒绝';
          break;
        case 4:
          returnStr = ' 取消审核';
          break;
        default:
          returnStr = '';
          break;
      }
      return returnStr;
    },
    fillInInvoice(id,reconciliator) {
      this.$refs.invoiceInformation.openDialog(id,reconciliator);
    },
    addContractPrice(id) {
      this.$refs.addContractPrice.openDialog(id, this.planType);
    },
    // 导出数据
    exportData() {
      let token = getSessionStore('token');
      const ids = [];
      this.checkTableData.forEach(item => {
        ids.push(item.id);
      });
      const exportParams = {
        type: this.planType,
        settNo: this.numIpt,
        title: this.titleIpt,
        companyName: this.companyNameNew,
        startTime: this.timeIpt[0] ? this.timeIpt[0] : '',
        endTime: this.timeIpt[1] ? this.timeIpt[1] : '',
        settType: this.typeIpt,
        status: this.stateIpt,
        ids: ids,
      };
      const exportName =
        this.planType === 4
          ? '供应商公路托运费对账单结算数据'
          : this.planType === 5
            ? '供应商水路托运费对账单结算数据'
            : '供应商水路资源车托运费对账单结算数据';
      window.exportExcel(
        baseUrl +
        `/platform/customer/accountPrice/export?access_token=${token}`,
        exportParams,
        exportName,
      );
      this.clearCheckTableData();
    },
    selectionDataChange(selection) {
      this.checkTableData = selection;
    },
    clearCheckTableData() {
      this.$refs.listTable.clearSelection();
      this.checkTableData = [];
      this.accountList();
    },
    invoiceReceived(row) {
      this.$confirm('您确认已经收票么？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          const {status, message} = await receiveInvoice(row.id,row.reconciliator);
          if (status !== 0) return this.$message.warning(message);
          this.$message.success(message);
          await this.accountList();
        })
        .catch(() => {
        });
    },
    invoiceReturn(id, reconciliator) {
      this.$refs.statementReturnedRef.dialogOpen(id, reconciliator);
    },
    async titleChange(id,reconciliator) {
      this.$prompt('标题', '更改标题', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
      })
        .then(async ({value}) => {
          const {status, message} = await changeTitle({
            id,
            title: value,
            reconciliator
          });
          if (status !== 0) return this.$message.warning(message);
          this.$message.success(message);
          await this.accountList();
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消修改',
          });
        });
    },
  },
};
</script>

<style lang="scss" scoped>
.mainContainer {
  width: 100%;
  padding: 20px 15px 0 25px;

  .tabs {
    float: left;
    margin-left: 20px;
    margin-top: 2px;
    display: flex;
    justify-content: space-between;
    width: 500px;
    margin-bottom: 20px;

    div {
      //background: #ccc;
      width: 120px;
      height: 30px;
      line-height: 30px;
      color: #48599e;
      text-align: center;
      font-size: 13px;
      cursor: pointer;
      border: 1px solid #48599e;
      font-weight: 700;
      transition: all 0.3s;
    }

    .left {
      border-top-left-radius: 10px;
      border-bottom-left-radius: 10px;
    }

    .right {
      /*width: 160px;*/
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }

    .active {
      background: #48599e;
      color: #fff;
    }
  }

  .img-box {
    position: relative;
    width: 150px;
    height: 100px;

    img {
      width: 150px;
      height: 100px;
    }

    .tips {
      position: absolute;
      display: none;
    }

    &:hover .tips {
      display: block;
      position: absolute;
      //bottom:0;
      top: 0;
      left: 0;
      color: #fff;
      width: 146px;
      z-index: 10;
      height: 148px;
      background: #000;
      opacity: 0.6;
    }
  }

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

  .content {
    display: flex;
    flex-direction: column;
    align-items: center;

    .tableContainer {
      margin-top: 30px;
      margin-bottom: 25px;
      width: 100%;

      ::v-deep {
        .el-table__expand-icon:after {
          content: '';
        }

        // .el-table__expand-icon > i {
        //   //display: none;
        // }

        .el-table__expand-column {
          border-right: none;
        }

        body .el-table th.gutter {
          display: table-cell !important;
        }

        .el-badge__content {
          top: 4px !important;
          right: 1px !important;
        }

        .el-badge__content {
          background-color: #f56c6c !important;
        }

        .el-table .cell {
          padding: 0;
        }

        .el-table th {
          padding: 0;
        }

        .el-table td {
          padding: 0;
        }
      }
    }

    .paginationContainer {
      margin-right: auto;
      display: flex;
      align-items: center;
      margin-bottom: 20px;

      span {
        font-size: 13px;
      }
    }
  }

  .carContainer {
    width: 100%;
    padding: 15px 40px 10px 20px;
    max-height: 75vh;
    overflow: auto;

    &Title {
      display: flex;
      flex-direction: column;

      span {
        color: #101010;
        font-weight: 700;
        margin-bottom: 5px;
      }

      &Content {
        width: 100%;
        padding-left: 15px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        margin-bottom: 10px;

        &Item {
          height: 25px;
          padding: 0 5px;
          background-color: #a4adb3;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-right: 10px;
          margin-bottom: 5px;

          i {
            color: #000;
            font-size: 17px;
            cursor: pointer;
          }

          p {
            cursor: pointer;
          }
        }
      }
    }

    .btnContainer {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 30px 0 10px 0;

      button {
        margin: 0 15px;
      }
    }
  }

  .detail {
    width: 100%;
    padding: 10px 0 20px 20px;
    max-height: 70vh;
    overflow: auto;

    ::v-deep {
      .el-table td,
      .el-table th {
        padding: 0;
      }

      .cell {
        font-size: 10px;
        padding: 0;
      }
    }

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

        &Item {
          margin-bottom: 20px;

          .imgContainer {
            display: flex;
            align-items: center;
          }

          .span1 {
            font-weight: 700;
          }

          span {
            font-size: 14px;
          }

          .specialOne {
            width: 50%;
          }
        }

        .specialItem {
          display: flex;
        }
      }
    }

    .operation {
      display: flex;
      flex-direction: column;

      ::v-deep {
        .el-table .ui-warning-row {
          background-color: #fef0f0 !important;
        }

        .el-table--enable-row-hover
        .el-table__body
        tr.ui-warning-row:hover
        > td {
          background-color: #fef0f0 !important;
        }

        .el-table .ui-warning-row .cell {
          color: red;
        }
      }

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
        padding: 0 20px;

        &Nav {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-end;

          span {
            color: rgba(51, 136, 255, 1);
            text-decoration: underline;
            margin-right: 10px;

            &:hover {
              cursor: pointer;
            }
          }
        }
      }
    }
  }

  .reasonContainer {
    width: 100%;
    padding: 20px 30px;

    ::v-deep {
      .el-textarea__inner {
        min-height: 100px !important;
      }
    }

    .reasonBtn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-end;
    }
  }

  .addCost {
    display: flex;
    flex-direction: column;
    padding: 10px 40px 10px 10px;
    max-height: 75vh;
    overflow: auto;

    &Nav {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
    }

    &Table {
      margin-top: 30px;
      margin-bottom: 25px;
      width: 100%;

      ::v-deep {
        .el-table__expand-icon:after {
          content: '';
        }

        // .el-table__expand-icon > i {
        //   //display: none;
        // }

        .el-table__expand-column {
          border-right: none;
        }

        body .el-table th.gutter {
          display: table-cell !important;
        }

        .el-table__header .el-table-column--selection .cell .el-checkbox:after {
          color: rgb(127, 127, 127);
          content: '全选';
          font-size: 12px;
          font-weight: 700;
          //margin-left: 2px;
        }

        .el-table__header .el-table-column--selection .cell .el-checkbox {
          margin-left: 8px;
        }

        .el-checkbox {
          margin-left: 16px;
        }

        .el-table .cell {
          padding: 0;
        }

        .el-table th {
          padding: 0;
        }

        .el-table td {
          padding: 0;
        }
      }
    }

    .paginationContainer {
      margin-right: auto;
      display: flex;
      align-items: center;
      margin-bottom: 20px;

      span {
        font-size: 13px;
      }
    }
  }

  .depart {
    width: 100%;
    padding: 10px 40px 10px 10px;
    max-height: 75vh;
    overflow: auto;

    .imgUp {
      display: flex;
      flex-direction: column;

      .imgLength {
        display: flex;
        align-items: center;
        width: 90%;

        span {
          margin-left: auto;
          color: rgb(183, 183, 183);
          font-size: 16px;
        }
      }
    }

    &Table {
      margin-bottom: 25px;
      width: 100%;

      .tableAddBtnContainer {
        border: 1px solid #ebeef5;
        border-top-style: none;
        width: 100%;
        height: 35px;
        display: flex;
        align-items: center;
        padding-left: 15px;

        .AddContainer {
          display: flex;
          align-items: center;

          &:hover {
            cursor: pointer;
          }
        }

        img {
          object-fit: cover;
          margin-right: 5px;
        }

        p {
          font-size: 13px;
          color: #f59a23;
          font-family: 'Arial Normal', 'Arial', sans-serif;
        }
      }

      ::v-deep {
        .el-table .cell {
          padding: 0;
        }

        .el-table th {
          padding: 0;
        }

        .el-table td {
          padding: 0;
        }
      }
    }

    .specialItem {
      ::v-deep {
        .el-form-item__content {
          margin-left: 0 !important;
        }
      }
    }

    ::v-deep {
      .el-form-item__label {
        font-weight: 700;
      }

      .el-form-item {
        margin-bottom: 13px;
      }

      .el-form-item__label {
        padding: 0;
      }

      .el-form-item__content {
        position: relative;
      }
    }

    .btnContainer {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 30px 0 10px 0;

      button {
        margin: 0 15px;
      }
    }
  }

  ::v-deep {
    .el-table th > .cell {
      font-weight: 700 !important;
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
    color: #ffffff;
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
  }
}

.spanStyle {
  color: rgb(51, 136, 255);
  cursor: pointer;
  margin-left: 10px;
}
</style>
