import { getSessionStore } from '@/config/mUtils';
import { baseUrl } from '@/config/env';

export function getImport(url) {
    let url_type = window.location.host,
        token = getSessionStore('token');

    if (url_type){
        let ip = url_type.split(':')[0];

        if('http://172.20.28.50:81'.indexOf(ip) !=-1){
            url = 'http://172.20.28.50:81' + url;
        } else{
            url = baseUrl + url;
        }
        return url+'?access_token='+token;
    } return;
}
