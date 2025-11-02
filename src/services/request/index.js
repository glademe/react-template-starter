import axios from "axios";
import {REQUEST_API_URL, DEFAULT_TIME_OUT} from "./constants.js";


class AxiosRequest {
    constructor(baseUrl, timeout = 5000) {
        this.instance = axios.create(
            {
                baseUrl,
                timeout
            }
        )

        // 拦截响应
        this.instance.interceptors.response.use((response) => {
            return response.data;
        }, error => {
            return Promise.reject(error);
        })
    }

    request(config) {
        return this.instance(config)
    }

    // GET请求
    get(config) {
        return this.request({...config, method: 'GET'})
    }

    // POST请求
    post(config) {
        return this.request({...config, method: 'POST'})
    }
}

export default new AxiosRequest(REQUEST_API_URL, DEFAULT_TIME_OUT)