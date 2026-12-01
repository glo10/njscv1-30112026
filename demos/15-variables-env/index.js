import { createServer } from "node:http";
process.loadEnvFile('.env')
const {PORT, MONGO_DB_URL} = process.env
createServer(function(req, res) {
    res.end('OK')
}).listen(PORT, function() {
    console.log(`Running at http://localhost:${PORT}` )
})