import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    image:{
        type:String,
        require:true
    },
    designation:{
        type:String,
        require:true
    },
    salary:{
        type:Number,
        require:true
    }
},{timestamps:true})

const Employee = mongoose.model("EmployeeDatas",EmployeeSchema)

export default Employee