const Users=require('../Models/userModel')

exports.registerUser=async(req,res)=>{
    console.log("inside register user");
    console.log(req.body)
    const {username,email,password}=req.body
    
    try{
        const exsitingUser=await Users.findOne({email})
    if(exsitingUser){
        res.status(400).json({message:"user already existing"})
    }
    else{
        const newUser=new Users({username,email,password})
        await newUser.save()
        res.status(200).json(newUser)
    }
    }
    catch(err){
        res.status(500).json({message:"Error in Registering",error:err.message})
    }
}

exports.loginUser=async(req,res)=>{
    const {email,password}=req.body
    const exsitingUser=await Users.findOne({email})
    try{

        if(exsitingUser)
        {
            if(password==exsitingUser.password)
            {
           
                res.status(200).json({message:"Login Successful",user:exsitingUser})
            }
            else{
                res.status(401).json({message:"Invalid password"})
            }
        }
        else{
            res.status(400).json({message:"User Not Found"})
        }
    }
    catch(err){
        res.status(500).json({message:"error in login",error:err.message})
    }
}