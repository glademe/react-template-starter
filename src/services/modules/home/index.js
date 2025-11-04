import AxiosRequest from "../../request/index.js"

export function getGoodsPriceInfo() {
    return AxiosRequest.get({
        url: "/home/goodprice"
    })
}