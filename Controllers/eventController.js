const Events=require('../Models/eventModel')
exports.addEvent=async(req,res)=>{
    console.log("inside register user");
    console.log(req.body)
    const { title, description, date, startTime, endTime, createdBy}=req.body
    
    try{
    
        const newEvent=new Events({ title, description, date, startTime, endTime, createdBy})
        await newEvent.save()
        res.status(200).json(newEvent)
   
    }
    catch(err){
        res.status(500).json({message:"Error in Creating",error:err.message})
    }
}
exports.getEvents=async(req,res)=>{
    console.log("inside getEvents");
  
    
    try{
       
        const allEvents=await Events.find()
         res.status(200).json(allEvents);
         console.log(allEvents);
         
        
    }
    catch(err)
    {
        res.status(500).json(err);
        
    }
    
}
exports.deleteEvent=async(req,res)=>{
    console.log("inside delete Events");
  const {id}=req.params
    
    try{
       
        const removeEvents=await Events.findByIdAndDelete({_id:id})
         res.status(200).json(removeEvents);
         console.log(removeEvents);
         
        
    }
    catch(err)
    {
        res.status(500).json(err);
        
    }
    
}
exports.updateEvent=async(req,res)=>{
    console.log("inside update Events");
  const {id}=req.params
  const { title, description, date, startTime, endTime, createdBy}=req.body

    
    try{
       
        const updateEvents=await Events.findByIdAndUpdate({_id:id},{ title, description, date, startTime, endTime, createdBy},{new:true})
         res.status(200).json(updateEvents);
         console.log(updateEvents);
         
        
    }
    catch(err)
    {
        res.status(500).json(err);
        
    }
    
}