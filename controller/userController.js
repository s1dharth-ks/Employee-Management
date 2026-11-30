import bcrypt from "bcrypt";
import User from "../models/user.js";
import jwt from "jsonwebtoken"

export const register = async(req,res)=>{
    try{
        const {name,email,password,role} = req.body
        if(!email){
            console.log("email is required");           
        }
        const existingEmail = await User.findOne({email})
        if(existingEmail){
            console.log("Email is already existing...");
        }else{
            const saltRound = 10
            const salt = bcrypt.genSaltSync(saltRound)
            console.log(salt);
            const hash = bcrypt.hashSync(password,salt)
            const newEmployee = new User({name,email,password:hash,role})
            const savedEmployees = await newEmployee.save()
            res.status(200).json({
                status:true,
                message:"register succesfully",
                data: savedEmployees 
            })
    }
       
    }catch(err){
        console.log(err);
    }
}

export const getEmployees = async(req,res)=>{
    try{
        const Users = await User.find()

        res.status(200).json({
            status : true,
            message : "successfull",
            data : Users
        })
    }catch(err){
        console.log(err);   
    }

}

export const login = async(req,res)=>{
    try{
        const {email,password} = req.body
        console.log(req.body);
        
        console.log(email);
        console.log(password);
        
        
        if(!email || !password){
            console.log("Emali and Password is required...!");
        }

        // console.log(req.body)
        const Employee = await User.findOne({email})
        console.log(Employee);
        
        
        if(!Employee){
            console.log("Employee is not found"); 
        }
        const ispassword = await bcrypt.compare(password,Employee.password)
        console.log(ispassword);

        if(!ispassword){
            console.log("invalid password");
        }else{
            const token = jwt.sign(
                {  UserId:Employee._id,  UserEmail:Employee.email, UserRole: Employee.role },
                process.env.secret,
            {expiresIn: "30d"}
        )
        res.status(200).json({
            status:true,
            message:"successfull",
            data: Employee,
            acsess_token:token
        })
        }
    }catch(err){
        console.log(err) 
    }
}