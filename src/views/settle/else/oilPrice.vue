<template>
  <div class='mainContainer'>
    <div class='nav'>
      <el-form :model='searchForm' label-width='80px' :inline='true'
               class='demo-form-inline flex1'>
        <el-form-item label='委托商：'>
          <el-input v-model='searchForm.companyName' size='mini'
                    placeholder='请输入委托商名称' />
        </el-form-item><el-form-item label='供应商：'>
        <el-input v-model='searchForm.companyName' size='mini'
                  placeholder='请输入供应商名称' />
      </el-form-item>

        <el-form-item label='标题：'>
          <el-input v-model='searchForm.title' size='mini'
                    placeholder='请输入标题' />
        </el-form-item>
        <el-form-item label='编号：'>
          <el-input v-model='searchForm.number' size='mini' placeholder='请输入编号' />
        </el-form-item>

        <el-form-item>
          <el-button size='small' class='searchBtn' @click='searchBtn'>查询</el-button>
          <el-button size='small' class='resetBtn' @click='resetBtn'>重置</el-button>
          <el-button size='small' type='danger' @click='btnClick("delete")'>删除</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class='content'>
      <div class='tableContainer'>
        <el-table
          ref='multipleTable'
          v-loading='tableLoad'
          :data='TableDatas'
          style='width: 100%'
          border
          stripe
          tooltip-effect='dark'
          :reserve-selection='true'
          :row-key='(row)=>{return row.id}'
          :header-cell-style="{color:'#3B3B3B','font-size':'13px','height':'48px',background:'#E8E8E8'}"
          :cell-style="{'color':'#7F7F7F','font-size':'13px','height':'52px',}"
        >
          <el-table-column type='selection' align='center' width='50px'
                           :reserve-selection='true'/>
          <el-table-column label='序号' align='center' width='50px' type='index' />
          <el-table-column prop='companyName' label='委托商' align='center' show-overflow-tooltip />
          <el-table-column prop='companyName' label='供应商' align='center'  show-overflow-tooltip/>
          <el-table-column prop='title' label='标题' align='center'  show-overflow-tooltip/>
          <el-table-column prop='number' label='编号' align='center' width='150'
                           show-overflow-tooltip />
          <el-table-column prop='costTypeName' label='油价总金额' align='center' />
          <el-table-column prop='costInstruction' label='是否绑定对账单' align='center' width='150'/>
          <el-table-column label='操作' width='530' align='center'>
            <template slot-scope='scope'>
              <el-button size='mini' type='primary' @click='detailClick(scope.row.id)'>详情
              </el-button>
              <el-button  size='mini' type='primary' @click='modify(scope.row)' class='yellow-bg'>修改
              </el-button>
              <el-button size='mini' type='danger' @click='btnClick("deleted", scope.row)'>删除
              </el-button>
              <el-button  size='mini' type='primary' @click='referClick(scope.row)'>提交对账
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class='paginationContainer'>
        <span>共{{ total }}条</span>
        <el-pagination
          background
          :page-sizes='[10, 20, 30, 40]'
          layout='sizes,prev, pager, next,jumper'
          :total='total'
          @size-change='contractSizeChange'
          @current-change='contractCurrentChange'
          @prev-click='contractCurrentChange'
          @next-click='contractCurrentChange'
        />
      </div>
    </div>
    <!--详情-->
    <oil-details ref="oilDetails"/>
    <!--修改-->
    <change-oil ref="changeOil"/>
    <!--提交对账-->
    <bill-oil ref="billOil"/>
  </div>
</template>

<script>
import { getPage, oilDelete} from '@/service/contract'
import OilDetails from "@/views/settle/else/components/oilDetails.vue";
import changeOil from '@/views/settle/else/components/editOil.vue'
import billOil from "@/views/settle/else/components/billOil.vue";
export default {
  components: {OilDetails,changeOil,billOil},
  data() {
    return {
      searchForm: {
        companyName: '',
        companyType: '',
        number: '',
        title: '',
        page: 1,
        size: 10,
      },
      total: 0,
      tableLoad: false,
      TableDatas: [],
      selectedData: [],
    };
  },
  created() {
    this.searchBtn();
  },
  methods: {
    btnClick(str, row) {
      switch (str) {
        case 'delete':
          if (this.selectedData.length === 0) return this.$message.warning('请选择数据后删除！');
          const deleteIds = this.selectedData.map(item => item.id)
            .join(',');
          this.disableClick(deleteIds);
          break;
        case 'deleted':
          this.disableClick(row.id, str);
          break;
      }
    },
    // 查询
    searchBtn() {
      this.page = 1;
      this.getPage();
    },
    // 分页查询
    async getPage() {
      this.tableLoad = true;
      const {
        status,
        message,
        data,
      } = await getPage(this.searchForm);
      this.tableLoad = false;
      if (status !== 0) return this.$message.warning(message);
      this.total = data.total;
      this.TableDatas = data.records;
    },
    // 重置
    resetBtn() {
      this.searchForm.companyName = '';
      this.searchForm.number = '';
      this.searchForm.title = '';
    },

    billCurrentChange(page){
      this.billData.page = page;
    },
    contractSizeChange(sizes) {
      this.size = sizes;
      this.searchBtn();
    },
    contractCurrentChange(page) {
      this.page = page;
      this.expensepaging();
    },
    //详情
    detailClick(id){
      this.$refs.oilDetails.dialogOpen(id)
    },
    //修改
    modify(id){
      this.$refs.changeOil.dialogOpen(id)
    },
    //删除
    disableClick(id){
      this.$confirm('确定要删除当前数据吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          let res = await oilDelete(id);
          if (res.status !== 0) return this.$message.error(res.message);
          this.$message.success(res.message);
          this.searchBtn();
        })
        .catch(() => {
        });
    },
    //提交对账
    referClick(row){
      this.$refs.billOil.dialogOpen(row.id)
    }
  },
}
</script>

<style lang='scss' scoped>
.mainContainer {
  width: 100%;
  padding: 20px 15px 0 25px;
  background-color: #fff;

  .nav {
    width: 100%;
    display: flex;
    align-items: center;
    flex-wrap: wrap;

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
      margin-top: 10px;
      margin-bottom: 25px;
      width: 100%;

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

  ::v-deep {
    .el-table th > .cell {
      font-weight: 700 !important;
    }
  }
}
.paginationContainer {
  margin-right: auto;
  display: flex;
  align-items: center;
  margin-bottom: 0px;

  span {
    font-size: 13px;
  }
}
.el-pagination{
  padding: 5px 3px;
}

</style>
