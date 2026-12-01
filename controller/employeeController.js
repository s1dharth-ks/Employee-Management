import Employee from "../models/employee.js";

export const addEmployee = async(req,res)=>{
    try{
        console.log("yrtf");
        
        if(req.userDetails.userRole != "admin"){
            res.status(200).json({
                status: false,
                message: "access denied...."
            })
        }
        const {name, email, image, designation, salary} = req.body;
        if(!name)   console.log("Name is required");
        if(!email)   console.log("email is required");
        if(!designation)   console.log("designation is required");
        if(!salary)   console.log("salary is required");

        const existingEmail = await Employee.findOne({email})
        if(existingEmail) console.log("The Email is already existing...");
        
        const newEmployee = new Employee({ name, email, designation, salary})
        const savedEmployee = await newEmployee.save()

        res.status(200).json({
            status:true,
            message:"succesfull",
            data:savedEmployee
        })
    }catch(err){
        console.log("registration faild...",err);
        
    }
    
} 

export const getEmployee = async(req,res)=>{
    try{
        const {name, designation, minSal, maxSal} = req.query
        const filter = {}
        
        if(name) filter.name = {$regex: name,$options: "i"}
        if(designation) filter.designation = {$regex: designation,$options: "i"}

        if(minSal || maxSal){
            filter.sal = {}
            if(minSal) filter.sal.$gte = Number(minSal)
            if(maxSal) filter.sal.$lte = Number(maxSal)
        }

        if(!filter){
            const emp = await Employee.find()
            res.status(200).json({
                status:true,
                message:"successfull",
                data:emp
            })
        }else{
            const emp = await Employee.find(filter)
            res.status(200).json({
            status:true,
            message:"successfull",
            data:emp
            })
        }

    }catch(err){
        console.log("getting failed",err);
        
    }
}