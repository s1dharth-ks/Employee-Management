import User from "../models/user.js";


export const authCheck = async(req,res)=>{
    if(req.method === "OPTIONS"){
        return next()
    }else{
        try{
            const token = req.headers.authorization.split(' ')[1]
            if(!token){
                console.log("authentication failed");
                
            }else{
                const decodedToken = jwt.verify(token,procces.env.secret)
                const validUser = await User.findOne({_id:decodedToken.employeeId})

                if(!validUser){
                    console.log("Invalid Credentials...");
                }else{
                    req.userDetails = {userId:empl}
                }
            }
        }catch(err){

        }
    }
}