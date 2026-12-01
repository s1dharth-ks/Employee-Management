import User from "../models/user.js";
import jwt from "jsonwebtoken"


export const authCheck = async(req,res,next)=>{
    if(req.method === "OPTIONS"){
        return next()
    }else{
        try{
            const token = req.headers.authorization.split(' ')[1]
            if(!token){
                console.log("authentication failed");
                
            }else{
                const decodedToken = jwt.verify(token,process.env.secret)
                const validUser = await User.findOne({_id:decodedToken.UserId})

                if(!validUser){
                    console.log("Invalid Credentials...");
                }else{
                    req.userDetails = {userId:decodedToken.UserId,userRole:decodedToken.UserRole}
                    next()
                }
            }

        }catch(err){
            console.log("authentication failed...",err);
            
        }
    }
}