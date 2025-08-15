const {Server} = require('socket.io');
const aiService = require('../services/ai.service')

function setUpSocketServer(httpServer){

    const io = new Server(httpServer,{})
    io.on('connection',(socket)=>{
        console.log('A User Connected');

        socket.on('ai-message',async(message)=>{
            const result = await aiService.generateContent(message)

            socket.emit('ai-message-response',result)
        })

    })

    io.on('disconnect',()=>{
        console.log('A user disconnected')
    })
}

module.exports = {setUpSocketServer}