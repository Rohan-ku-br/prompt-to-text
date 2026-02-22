require('dotenv').config()
const app = require('./src/app')
const connectdb = require('./src/db/db')
const socketServer = require('./src/socket/socket.server')
const httpServer = require('http').createServer(app)


connectdb()
socketServer(httpServer)

httpServer.listen(3000, ()=>{
    console.log('server run on port number 3000');
    
})