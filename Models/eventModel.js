const mongoose=require('mongoose')
const eventSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:false,

    },
    date:{
        type:String,
        required:true
       
    },
   startTime:{
        type:String,
        required:true,
         unique:true
       
    },
    endTime:{
         type:String,
        required:false,
    },
     createdBy:{
         type:String,
        required:false,
    }
})
module.exports=mongoose.model('Events',eventSchema)