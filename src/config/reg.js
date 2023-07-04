/*
* @Author: Administrator
* @Date:   2019-09-17 09:53:59
* @Last Modified by:   Administrator
* @Last Modified time: 2019-09-17 09:54:03
*/

//联系手机电话
export function isPhone(str) {
    let reg = /^[1][3,4,5,7,8][0-9]{9}$/;

    return reg.test(str);
}

//密码
export function isPwd(str) {
    let reg = /^(?=[a-zA-Z]+)[a-zA-Z0-9_]{8,16}$/;

    return reg.test(str);
}
