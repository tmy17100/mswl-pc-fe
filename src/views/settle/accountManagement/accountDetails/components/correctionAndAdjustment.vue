<template>
  <el-dialog :title='dialogTitle' :visible.sync='dialogVisible' width='1400px' center top='10vh'
             @close='dialogClose' :close-on-click-modal='false'>
    <el-table
      :data='tableData'
      v-loading='tableLoading'
      style='width: 98%; margin: 10px auto;'
      border
      :header-cell-style='headerCellStyle'
      :span-method='objectSpanMethod'
    >
      <el-table-column label='收入端' align='center'>
        <el-table-column prop='standingBookMonth' label='台账月' align='center' min-width='100px'/>
        <el-table-column prop='consignorName' label='委托商' align='center' min-width='100px'/>
        <el-table-column prop='srYFRate' label='收入运费税率' align='center' min-width='100px'/>
        <el-table-column prop='yfprice' label='收入总运费' align='center' min-width='100px'/>
        <el-table-column prop='yfcount' label='收入运费数量' align='center' min-width='100px'/>
        <el-table-column prop='srZXRate' label='收入装卸费税率' align='center' min-width='100px'/>
        <el-table-column prop='zxprice' label='装卸费' align='center' min-width='100px'/>
        <el-table-column prop='zxcount' label='收入装卸费数量' align='center' min-width='100px'/>
        <el-table-column prop='startPlace' label='起始地' align='center' min-width='100px'/>
        <el-table-column prop='startPort' label='起始港' align='center' min-width='100px'/>
        <el-table-column prop='endPlace' label='交车地' align='center' min-width='100px'/>
        <el-table-column prop='endPort' label='交车港' align='center' min-width='100px'/>
      </el-table-column>
      <el-table-column label='成本端' align='center'>
        <el-table-column prop='supplierName' label='供应商' align='center' min-width='100px'/>
        <el-table-column prop='type' label='费用类型' align='center' min-width='100px'/>
        <el-table-column prop='zcRate' label='支出税率' align='center' min-width='100px'/>
        <el-table-column prop='zcPrice' label='支出总金额' align='center' min-width='100px'/>
        <el-table-column prop='zcCount' label='供应商数量' align='center' min-width='100px'/>
        <el-table-column prop='startPlace2' label='起始地' align='center' min-width='100px'/>
        <el-table-column prop='startPort2' label='起始港' align='center' min-width='100px'/>
        <el-table-column prop='endPlace2' label='交车地' align='center' min-width='100px'/>
        <el-table-column prop='endPort2' label='交车港' align='center' min-width='100px'/>
      </el-table-column>
    </el-table>
  </el-dialog>
</template>

<script>
import {adjustAccountDetail} from '@/service/account';

export default {
  name: 'CorrectionAndAdjustment',
  data() {
    return {
      dialogTitle: '纠错调账',
      tableLoading: false,
      dialogVisible: false,
      submitLoading: false,
      tableData: [],
      headerCellStyle: {
        'color': '#3B3B3B',
        'font-size': '13px',
        'height': '48px',
        'background': '#E8E8E8',
      },
    };
  },
  methods: {
    getType(type) {
      switch (type) {
        case 1:
          return '公路运费';
        case 2:
          return '水路运费';
        case 3:
          return '装船费';
        case 4:
          return '卸船费';
        case 5:
          return '过驳费';
        case 6:
          return '转船费';
        case 7:
          return '堆存费';
        case 8:
          return '提车费';
        default:
          return '--';
      }
    },
    // 合并相同列
    objectSpanMethod({
                       row,
                       column,
                       rowIndex,
                       columnIndex,
                     }) {
      // data ：需要修改的列数和列的属性 第一列从0开始
      const data = [
        {columnIndex: 0, value: 'standingBookMonth'},
        {columnIndex: 1, value: 'consignorName'},
        {columnIndex: 2, value: 'srYFRate'},
        {columnIndex: 3, value: 'yfprice'},
        {columnIndex: 4, value: 'yfcount'},
        {columnIndex: 5, value: 'srZXRate'},
        {columnIndex: 6, value: 'zxprice'},
        {columnIndex: 7, value: 'zxcount'},
        {columnIndex: 8, value: 'startPlace'},
        {columnIndex: 9, value: 'startPort'},
        {columnIndex: 10, value: 'endPlace'},
        {columnIndex: 11, value: 'endPort'},
      ];
      for (let index = 0; index < data.length; index++) {
        if (columnIndex === data[index].columnIndex) {
          const _row = this.filterData(this.tableData, data[index].value)[rowIndex];
          const _col = _row > 0 ? 1 : 0;
          return {
            rowspan: _row,
            colspan: _col,
          };
        }
      }
    },
    // 根据是否有相同数据返回一个如[2,0,3,0,0]格式的数组(公共的)
    filterData(arr, value) {
      let spanOneArr = [];
      let concatOne = 0;
      arr.forEach((item, index) => {
        if (index === 0) {
          spanOneArr.push(1);
        } else {
          // name 修改
          if (item[value] === arr[index - 1][value]) {
            spanOneArr[concatOne] += 1;
            spanOneArr.push(0);
          } else {
            spanOneArr.push(1);
            concatOne = index;
          }
        }
      });
      return spanOneArr;
    },
    // 打开弹出框
    dialogOpen(searchForm) {
      this.getTableData(searchForm);
      this.dialogVisible = true;
    },
    async getTableData(searchForm) {
      // this.tableLoading = true;
      // const data = await adjustAccountDetail(searchForm);
      // if (data.status !== 0) return this.$message.warning(data.message)
      // this.tableLoading = false;
      // this.tableData = data.data;
      this.tableData = [
        {
          "id": "69bc04e68bd34f6cb9ac2639d2f29b30,14442701e6634c2f93a015b1c34b4807",
          "standingBookMonth": "202307",//台账月
          "consignorName": "江苏悦达起亚汽车有限公司",//委托商
          "consignorId": "3cf446b047184596b5fd0c1deda154bf",
          "srYFRate": "9.0", //收入运费税率
          "srZXRate": null,  //收入装卸税率
          "startPlace": "江苏省/盐城市/亭湖区",  //起始地
          "startPlaceId": "320000/320900/320902",
          "startPort": "奇瑞港",//起始港
          "startPortId": "5dbf463019fd4708a04b92e215898ff0",
          "endPlace": "四川省/泸州市/泸州市",//交车地
          "endPlaceId": "510000/510500/10510500",
          "endPort": "唐家沱港",//交车港
          "endPortId": "315aa0bd743c47c7866b36c36b54ad30",
          "adjustAccountDetailSupplierVos": [   //从这里开始上面是收入端 下面是对应的成本端
            {
              "childrenIds": "498e43069d454a048312c35e5ee833ef",
              "supplierId": "4238ed668bae4ca1a843625c7c9f98e6",
              "supplierName": "芜湖瑞源物流有限公司",//供应商
              "type": 7,//费用类型  之后后端格式化
              "zcRate": null,//支出税率
              "zcPrice": 0,//支出金额
              "zcCount": 1,//支出数量
              "startPlace": "安徽省/芜湖市/鸠江区",//起始地
              "startPlaceId": "340000/340200/340207",
              "startPort": "奇瑞港",//起始港
              "startPortId": "5dbf463019fd4708a04b92e215898ff0",
              "endPlace": null,//交车地
              "endPlaceId": null,
              "endPort": null,//交车港
              "endPortId": null
            },
            {
              "childrenIds": "ac7e24ef16be445dbaed2aa09c8cf8e2,3f3511a1a8a0452ab7d2f5da0857c05d",
              "supplierId": "7f97e32dedd44846899fa0786d945067",
              "supplierName": "盐城市渝捷物流有限公司",
              "type": 1,
              "zcRate": 9.0,
              "zcPrice": 1642.00,
              "zcCount": 2,
              "startPlace": "江苏省/盐城市/亭湖区",
              "startPlaceId": "320000/320900/320902",
              "startPort": null,
              "startPortId": null,
              "endPlace": "安徽省/芜湖市/鸠江区",
              "endPlaceId": "340000/340200/340207",
              "endPort": "奇瑞港",
              "endPortId": "5dbf463019fd4708a04b92e215898ff0"
            },
            {
              "childrenIds": "4a539edd4b384463873648f124193117,8b104ce0633641e487b6b3bff8766125",
              "supplierId": null,
              "supplierName": null,
              "type": 8,
              "zcRate": null,
              "zcPrice": 0,
              "zcCount": 2,
              "startPlace": "江苏省/盐城市/亭湖区",
              "startPlaceId": "320000/320900/320902",
              "startPort": "奇瑞港",
              "startPortId": "5dbf463019fd4708a04b92e215898ff0",
              "endPlace": null,
              "endPlaceId": null,
              "endPort": null,
              "endPortId": null
            },
            {
              "childrenIds": "a9ce6cfe90df49c194eca15ee399695f,05389a8d3d6349749e0f2cc746683f27",
              "supplierId": "4ae54c1b031243f29b3e0eca2c695126",
              "supplierName": "重庆长航东风船舶工业有限公司",
              "type": 4,
              "zcRate": 6.0,
              "zcPrice": 46.00,
              "zcCount": 2,
              "startPlace": "安徽省/芜湖市/鸠江区",
              "startPlaceId": "340000/340200/340207",
              "startPort": "奇瑞港",
              "startPortId": "5dbf463019fd4708a04b92e215898ff0",
              "endPlace": "重庆市/重庆城区/江北区",
              "endPlaceId": "500000/500100/500105",
              "endPort": "唐家沱港",
              "endPortId": "315aa0bd743c47c7866b36c36b54ad30"
            },
            {
              "childrenIds": "31f91392f3b4465a8666ef81de5fb15f,df255341113f4b4da9653f5c3c119a79",
              "supplierId": "304a42c135354dbc828013f8c19d27a6",
              "supplierName": "重庆川皓物流有限公司",
              "type": 1,
              "zcRate": 9.0,
              "zcPrice": 831.53,
              "zcCount": 2,
              "startPlace": "重庆市/重庆城区/江北区",
              "startPlaceId": "500000/500100/500105",
              "startPort": "唐家沱港",
              "startPortId": "315aa0bd743c47c7866b36c36b54ad30",
              "endPlace": "四川省/泸州市/泸州市",
              "endPlaceId": "510000/510500/10510500",
              "endPort": null,
              "endPortId": null
            },
            {
              "childrenIds": "49844e4bf0874195905da70bde0be144",
              "supplierId": "4ae54c1b031243f29b3e0eca2c695126",
              "supplierName": "重庆长航东风船舶工业有限公司",
              "type": 7,
              "zcRate": null,
              "zcPrice": 0,
              "zcCount": 1,
              "startPlace": "重庆市/重庆城区/江北区",
              "startPlaceId": "500000/500100/500105",
              "startPort": "唐家沱港",
              "startPortId": "315aa0bd743c47c7866b36c36b54ad30",
              "endPlace": null,
              "endPlaceId": null,
              "endPort": null,
              "endPortId": null
            },
            {
              "childrenIds": "ecb7a3f3060842cd82ad5522b1e02b9a,d23ec81e96434380b08e79f0ca64d020",
              "supplierId": "4238ed668bae4ca1a843625c7c9f98e6",
              "supplierName": "芜湖瑞源物流有限公司",
              "type": 3,
              "zcRate": 6.0,
              "zcPrice": 120.00,
              "zcCount": 2,
              "startPlace": "安徽省/芜湖市/鸠江区",
              "startPlaceId": "340000/340200/340207",
              "startPort": "奇瑞港",
              "startPortId": "5dbf463019fd4708a04b92e215898ff0",
              "endPlace": "重庆市/重庆城区/江北区",
              "endPlaceId": "500000/500100/500105",
              "endPort": "唐家沱港",
              "endPortId": "315aa0bd743c47c7866b36c36b54ad30"
            },
            {
              "childrenIds": "19e3317e52a6466fa86dd333a63e1d67,2bc1930145a54638b9f96a5c3d97e0cc",
              "supplierId": "fe9757154d03493a88eafd75d7f390a8",
              "supplierName": "民生轮船股份有限公司",
              "type": 2,
              "zcRate": 9.0,
              "zcPrice": 700.00,
              "zcCount": 2,
              "startPlace": "安徽省/芜湖市/鸠江区",
              "startPlaceId": "340000/340200/340207",
              "startPort": "奇瑞港",
              "startPortId": "5dbf463019fd4708a04b92e215898ff0",
              "endPlace": "重庆市/重庆城区/江北区",
              "endPlaceId": "500000/500100/500105",
              "endPort": "唐家沱港",
              "endPortId": "315aa0bd743c47c7866b36c36b54ad30"
            }
          ],
          "zxprice": null,
          "yfcount": 2,
          "zxcount": 0,
          "yfprice": 3583.38
        }
      ]
    },
    dialogClose() {
      this.dialogVisible = false;
      this.tableData = []
    },
  },
};
</script>

<style lang='scss' scoped>
::v-deep .el-dialog {
  //max-height: 78vh;
  overflow: auto;
}

.btnContainer {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 13px;
  margin-top: 20px;

  button {
    margin: 0 15px;
  }
}
</style>
