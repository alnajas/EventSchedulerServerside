const express=require('express')
const db=require('./config/db')
const cors=require('cors')
const router=require('./Router/routes')
const server=express()
server.use(cors())
server.use(express.json())
server.use(router)
const PORT=3000
server.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
    
})