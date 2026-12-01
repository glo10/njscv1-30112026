import { createServer } from "node:http";
import { URL } from "node:url";
createServer(function(req, res) {
    const {url, headers} = req
    const baseUrl = `http://${headers.host}`
    const myUrl = new URL(url, baseUrl)
    console.log('myUrl', myUrl)
    const id = myUrl.searchParams.get('id')
    const login = myUrl.searchParams.get('login')
    console.log('id', id, 'login', login)
    res.end('OK')
}).listen(4500)