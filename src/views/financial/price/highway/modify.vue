<template>
    <div class="list-modify">
      <div class="modify">
        <div class="baseInfo">

          <div class="baseInfoContent">
            <el-form :model="modifyData" label-width="110px" label-position="right" :rules="rules" ref="ruleForm" class="demo-ruleForm">
              <el-form-item label="合同名称"  prop="name">
                <el-input v-model="modifyData.name" size="mini"></el-input>
              </el-form-item>
              <hr color="#F0F0F2"/>
              <el-form-item label="合同类型:" prop="type">
                <el-input v-model="modifyData.type" size="mini"></el-input>
              </el-form-item>
              <hr color="#F0F0F2"/>
              <el-form-item label="签订公司:" prop="company">
                <el-select v-model="modifyData.company" filterable placeholder="请选择" size="mini">
                  <el-option label="重庆xoxoxoxo" value="1"></el-option>
                  <el-option label="四川xoxoxoxo" value="2"></el-option>
                </el-select>
              </el-form-item>
              <hr color="#F0F0F2"/>
              <el-form-item label="签订合同编号:" prop="number">
                <el-input v-model="modifyData.number" size="mini"></el-input>
              </el-form-item>
              <hr color="#F0F0F2"/>
              <el-form-item label="签订时间:" prop="time">
                <el-date-picker
                  v-model="modifyData.time"
                  type="date"
                  placeholder="选择日期" size="mini">
                </el-date-picker>
              </el-form-item>
              <hr color="#F0F0F2"/>
              <el-form-item label="合同起始时间:" prop="startTime">
                <el-date-picker
                  v-model="modifyData.startTime"
                  type="daterange"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期" size="mini">
                </el-date-picker>
              </el-form-item>
              <hr color="#F0F0F2"/>
              <el-form-item label="内容:">
                <el-input
                  type="textarea"
                  :autosize="{ minRows: 2, maxRows: 4}"
                  placeholder="请输入内容"
                  v-model="modifyData.content" size="mini">
                </el-input>
              </el-form-item>
              <hr color="#F0F0F2"/>
              <el-form-item label="备注:">
                <el-input
                  type="textarea"
                  :autosize="{ minRows: 2, maxRows: 4}"
                  placeholder="请输入备注"
                  v-model="modifyData.content" size="mini">
                </el-input>
              </el-form-item>
              <hr color="#F0F0F2"/>
              <el-form-item label="合同图片" prop="img">
                <div class="imgUp">
                  <div class="imgLength"><span>{{modifyData.img.length}}/5</span></div>
                  <el-upload
                    ref="upload"
                    list-type="picture-card"
                    action="#"
                    :auto-upload="false"
                    accept="image/png, image/jpeg, image/jpeg, image/bmp, image/gif"
                    :before-upload="beforeAvatarUpload"
                    :on-change="uploadChange"
                    :on-remove="handleRemove"
                    :on-preview="handlePictureCardPreview"

                    :file-list="modifyData.img"
                    :limit="5"
                  >
                    <i class="el-icon-plus"/>
                  </el-upload>
                  <el-dialog :visible.sync="dialogVisible" append-to-body>
                    <img width="100%" :src="dialogImageUrl" alt="">
                  </el-dialog>
                </div>
              </el-form-item>
              <hr color="#F0F0F2"/>
              <el-form-item label="计算价格规则" prop="imgcal">
                <div class="imgUp">
                  <div class="imgLength"><span>{{modifyData.imgcal.length}}/5</span></div>
                  <el-upload
                    ref="upload"
                    list-type="picture-card"
                    action="#"
                    :auto-upload="false"
                    accept="image/png, image/jpeg, image/jpeg, image/bmp, image/gif"
                    :before-upload="beforeAvatarUpload"
                    :on-change="uploadChange_jisuan"
                    :on-remove="handleRemove_jisuan"
                    :on-preview="handlePictureCardPreview"

                    :file-list="modifyData.imgcal"
                    :limit="5"
                  >
                    <i class="el-icon-plus"/>
                  </el-upload>
                  <el-dialog :visible.sync="dialogVisible" append-to-body>
                    <img width="100%" :src="dialogImageUrl" alt="">
                  </el-dialog>
                </div>
              </el-form-item>
            </el-form>
            <div class="btnContainer">
              <el-button size="medium" class="searchBtn" :loading="addLoad" @click="addClick">修改</el-button>
              <el-button size="medium" class="resetBtn" @click="dialogClose">关闭</el-button>
            </div>
          </div>

        </div>

      </div>
    </div>
</template>

<script>
  import {
    baseUrl,
    baseImgUrl
  } from "@/config/env";
  import uploadImg from "@/components/uploadImg";
    export default {
      components:{
        uploadImg,
      },
      data(){
          return{
            modifyData:{
              state:'待生效',number:'1234567',type:'商务合同',
              content:'时代峰峻圣诞节阿萨德',startTime:'',
              company:'重庆什么dfsdfsdfsdfsdfdfsdfsdf公司',price:'12345666',
              name:'张晓辉',nameTell:'17700000000',
              img:[],imgcal:[],
              time:'2021-8-31 15:25:53'},
            operationData:[
              {operateTime:'2021-8-31 15:49:58',operateType:'启用',account:'王三文',remark:''},
              {operateTime:'2021-8-31 15:49:58',operateType:'禁用',account:'张三丰',remark:''},
              {operateTime:'2021-8-31 15:49:58',operateType:'添加',account:'赵兮雪',remark:''},
            ],
            baseImgUrl: baseImgUrl + "/",
            uploadUrl: "",
            dialogVisible:false,
            addLoad:false,
            dialogImageUrl:'',
            rules:{
              name:[
                { required: true, message: '请输入合同名称', trigger: 'blur' },
                { min: 3, max: 9, message: '长度在 3 到 9 个字符', trigger: 'blur' }
              ],
              type: { required: true, message: '请选择合同类型', trigger: 'blur' },
              company:{ required: true, message: '请选择签订公司', trigger: 'blur' },
              number:[
                { required: true, message: '请输入签订合同编号', trigger: 'blur' },
                {pattern:/^[A-Za-z0-9]+$/,message: '请输入正确签订合同编号'}
              ],
              time:{ required: true, message: '请选择签订时间', trigger: 'blur' },
              startTime:{ required: true, message: '请选择合同起始日期', trigger: 'blur' },
              img:{ required: true, message: '请选择合同照片', trigger: 'blur' },
              imgcal:{ required: true, message: '请选择价格计算规则', trigger: 'blur' },
            }
          }
      },
      methods:{
        init(){
          this.uploadUrl = baseUrl + "/web/attachment/upload";
        },
        beforeAvatarUpload(file) {
          const TypeArr = ['image/jpeg', 'image/png', 'image/bmp', 'image/gif', 'image/jpg']
          const isJPG =TypeArr.includes(file.type)
          const isLt10M = file.size / 1024 / 1024 < 10
          if (!isJPG) this.$message.error('上传图片只能为jpg/png/jpeg/bmp/gif格式')
          if (!isLt10M) this.$message.error('上传图片大小不能超过 10MB')

          return isJPG && isLt10M
        },
        uploadChange(file, fileList){
          this.modifyData.img=fileList;
        },
        handleRemove(file,fileList) {
          this.modifyData.img=fileList;
        },
        handlePictureCardPreview(file){
          this.dialogImageUrl = file.url;
          this.dialogVisible = true;
        },
        uploadChange_jisuan(file,fileList){
          this.modifyData.imgcal=fileList;
        },
        handleRemove_jisuan(file,fileList){
          this.modifyData.imgcal=fileList;
        },
        addClick(){
          this.$refs.ruleForm.validate((valid) => {
            if (valid) {
              this.addLoad = true;
              this.addLoad = false;
              this.$emit("modifyclose",false);
            } else {
              return false;
            }
          });
        },
        dialogClose(){
          this.$emit("modifyclose",false)
        }

      }
    }
</script>

<style lang="scss" scoped>
.list-modify{
::v-deep .modify{

.line{
  width: 12px;
  height: 32px;
  background-color: rgba(51, 84, 131, 100);
  margin-right: 10px;
}
.line +span{
  font-size: 16px;
  color: rgba(51, 84, 131, 100);
  font-weight: 600;
}
width: 100%;
padding: 10px 0 20px 20px;
.baseInfo{
  display: flex;
  flex-direction: column;
&Title{
   display:flex;
   align-items:flex-end;
p{
  font-weight: 700;
  font-size: 14px;
  color: rgba(51, 136, 255, 1);
  margin-left: 10px;
}
}
&Content{
   display:flex;
   flex-direction: column;
   justify-content: space-between;
   padding:20px 23px 0 23px;
   font-size: 14px;
    .center-f{
      display: flex;
    }
    .el-form-item{
      margin-bottom:0px;
      .el-input__inner{
        border: none;
      }
      .el-upload-list__item{
        width: 100px;
        height: 100px;
      }
      .el-upload--picture-card{
        width: 100px;
        height: 100px;
        line-height: 100px;
      }
    .el-form-item__label{
      color: #060606;


    }
      .el-input{
        width: 430px;
      }
      .el-textarea{
        width: 250px;

      }
    }
  .imgUp{
    display: flex;
    flex-direction: column;
    .imgLength{
      display: flex;
      align-items: center;
      width:100%;
      span{
        margin-left:auto;
        color: rgb(183, 183, 183);
        font-size: 16px;
      }
    }
  }
  }
}

  .btnContainer{
    width:100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 13px;
    margin-top: 20px;
    button{
      margin: 0 15px;
    }
  }
}
}
</style>
