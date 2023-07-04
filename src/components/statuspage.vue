<template>
	<div class="status-page">
		<div class="title">
			<img src="../assets/images/success.png" alt="">
			<div class="text">
				<div class="tip-text">{{tipText}}</div>
				<div class="desc">{{desc}}</div>
				<div class="desc">{{tip}}</div>
			</div>
		</div>
		<slot></slot>
	</div>
</template>

<script>
export default {
  props: {
  	tipText: {
  		default: '新增员工成功',
  		type: String
  	},
  	desc: {
  		default: '登录账号为绑定手机号码',
  		type: String
  	},
  	tip: {
  		default: '初始密码为手机号后6位',
  		type: String
  	}
  }
}
</script>

<style lang="scss" scoped>
.status-page{
width: 100%;
.title{
	width: 90%;
	margin: 0 auto;
	display: flex;
	img{
		vertical-align: middle;
		margin-top: 10px;
		width: 40px;
		height: 40px;
	}
	.text{
		flex: 1;
		color: #333;
		margin-left: 30px;
		.tip-text{
			font-weight: bold;
			vertical-align: middle;
			font-size: 20px;
		}
		.desc{
			margin-top: 6px;
			font-size: 12px;
		}
	}
}
}
</style>
