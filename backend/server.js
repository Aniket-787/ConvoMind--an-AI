require ('dotenv').config()
const app = require ('./src/app');
const connectDB = require('./src/db/db')
const http = require('http');
const { setUpSocketServer } = require('./src/socket/socket.server');

const httpServer = http.createServer(app);

setUpSocketServer(httpServer)

connectDB()


httpServer.listen(3000, () => {
    console.log('Server is running on port 3000');
})