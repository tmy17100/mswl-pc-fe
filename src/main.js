import Vue from 'vue';
import './style/common.scss';
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import router from './router';
import store from './store';
import App from './App.vue';
import { has } from './config/auth';
import './utils/directives';
// 打印
import Print from 'vue-print-nb';

Vue.use(Print);

// 高德地图
import VueAMap from 'vue-amap';
//引入高德地图
Vue.use(VueAMap);
VueAMap.initAMapApiLoader({
    'key': 'bb9843016802c79d52cff58429bb1c77',
    'plugin': ['AMap.Scale', 'AMap.OverView', 'AMap.ToolBar', 'AMap.MapType', 'AMap.PlaceSearch', 'AMap.Geolocation', 'AMap.Geocoder'],
    'v': '1.4.4',
    'uiVersion': '1.0'
});


import axios from 'axios';

Vue.prototype.$axios = axios;

//注册全局过滤器
import vueFilter from '@/filter';

for (let key in vueFilter) {
    Vue.filter(key, vueFilter[key]);
}

// 引入阿里图标
import './assets/icons/iconfont.css';
import { getSessionStore } from '@/config/mUtils';
import id from "element-ui/src/locale/lang/id";

Vue.config.productionTip = false;

Vue.use(ElementUI);

new Vue({
    router,
    store,
    has,
    'render': h => h(App)
}).$mount('#app');


window.exportExcel = function(url, exportParams, exportName) {
    // let blob = new Blob([data], {
    //         'type': 'application/vnd.ms-excel'
    //     }),
    //     resUrl = URL.createObjectURL(blob),
    //     link = document.createElement('a');
    //
    // link.style.display = 'none';
    // link.href = resUrl;
    // link.setAttribute('download', name);
    // document.body.appendChild(link);
    // link.click();
    // document.body.removeChild(link);
    let token = getSessionStore('token');

    fetch(url, {
        'method': 'POST',
        'body': JSON.stringify(exportParams), // 这里放请求数据
        'headers': {
            'Content-Type': 'application/json',
            'Authorization': token
        },
        'timeout': 5 * 60 * 1000
    })
        .then((res) => {
            return res.blob();
        })
        .then(response => {
            const blob = new Blob([response], { 'type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), // 导出.xlsx结尾的文件
                a = document.createElement('a');

            a.href = window.URL.createObjectURL(blob);
            a.download = exportName + '.xls';
            a.click();
        });
};
