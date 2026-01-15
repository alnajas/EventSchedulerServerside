require('dotenv').config()
const mongoose=require('mongoose')
const dbString=process.env.connectionString

mongoose.connect(dbString).then(res=>{
    console.log("server is connected to db");
    
})
.catch(err=>{
    console.log("error in connection",err);
    
})