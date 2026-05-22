const userModel = require('../user/userModel')
const viewerModel = require('./viewerModel')
const bcrypt = require('bcrypt')


const add = async (req, res)=>{
    let validation = ""

    if(!req.body.name){
        validation += "Name is Required"
    }
    if(!req.body.email){
        validation += "Email is Required"
    }
    if(!req.body.password){
        validation += "Password is Required"
    }
    if(!req.body.gender){
        validation += "gender is Required"
    }
    if(!req.body.contact){
        validation += "Contact is Required"
    }
 


    if(!!validation){
        res.send({
            success:false,
            status:422,
            message:"Validation Error "+ validation
        })
    }
    else{
        let userTotal = await userModel.countDocuments()
        let userObj = new userModel({
            autoId:userTotal+1,
            name:req.body.name,
            email:req.body.email,
            password:bcrypt.hashSync(req.body.password, 10),

        })

        userObj.save()
        .then( async (savedUser)=>{
            let userTotal = await userModel.countDocuments()
            let userObj = new userModel({
                autoId:userTotal+1,
                name:req.body.name,
                email:req.body.email,
                contact:req.body.contact,
                userId:savedUser._id
            })

            userObj.save()
            .then((savedUser)=>{
                savedUser.userId = savedUser._id

                savedUser.save()
                .then((result)=>{
                    res.send({success:true, status:200, message:"New Account Created for user", data:result})
                })
                .catch((err)=>{
                    res.send({success:false, status:500, message:err.message})
                })
            })
            .catch((err)=>{
                res.send({success:false, status:500, message:err.message})
            })
        })
        .catch((err)=>{
            res.send({success:false, status:500, message:err.message})
        })
    }

}

const all = (req, res)=>{
    req.body.status = true
    viewerModel.find(req.body).exec()
    .then((result)=>{
        res.send({
            success:true,
            status:200,
            message:"All Documents Loaded",
            total:result.length,
            data:result
        })
    })
    .catch((err)=>{
        res.send({
            success:false,
            status:500,
            message:err.message
        })
    })
}
const single = (req, res)=>{
    let validation = ""
    if(!req.body._id){
        validation +=" _id is required "
    }


    if(!!validation){
        res.send({
            success:false,
            status:422,
            message:"Validation Error "+validation
        })
    }
    else{
        viewerModel.findOne({_id:req.body._id}).exec()
        .then((result)=>{
            if(result == null){
                res.send({
                    success:false,
                    status:404,
                    message:"viewer Does not exist"
                })
            }
            else{
                res.send({
                    success:true,
                    status:200,
                    message:"Single Document Loaded",
                    data:result
                })
            }
        })
        .catch((err)=>{
            res.send({
                success:false,
                status:500,
                message:err.message
            })
        })
    }
}

const update = async (req, res) => {
    let validation = ""

    if (!req.body._id) {
        validation = "_id is required"
    }
    if (!!validation) {
        res.send({
            success: false,
            status: 422, message: "Validation Error : " + validation
        })
    }
    else {

        let prevUser = await userModel.findOne({$and:[
            { email: req.body.email },
            { userId : { $ne : req.body._id } }
        ]})

        if (!!prevUser) {
            res.send({ success: false, status: 409, message: "Email Already Exists" })
        }
        else {

            userModel.findOne({ userId: req.body._id }).exec()
                .then(userData => {
                    if (userData == null) {
                        res.send({
                            success: false,
                            status: 404, message: "User does not exist"
                        })
                    }
                    else {
                        if (!!req.body.name) userData.name = req.body.name
                        if (!!req.body.email) userData.email = req.body.email

                        userData.save()
                            .then(updatedUser => {
                                userModel.findOne({ _id: req.body._id }).exec()
                                    .then(userData => {
                                        if (userData == null) {
                                            res.send({
                                                success: false,
                                                status: 404, message: "user Data not exist"
                                            })
                                        }
                                        else {
                                            if (!!req.body.name) userData.name = req.body.name
                                            if (!!req.body.email) userData.email = req.body.email
                                            if (!!req.body.contact) userData.contact = req.body.contact
                                            if (!!req.body.address) userData.address = req.body.address

                                            userData.save()
                                                .then(updateduser => {
                                                    res.send({
                                                        success: true,
                                                        status: 200, message: "Profile Updated",
                                                        data: updateduser
                                                    })
                                                })
                                                .catch(err => {
                                                    res.send({
                                                        success: false,
                                                        status: 500, message: err.message
                                                    })
                                                })
                                        }
                                    })
                                    .catch(err => {
                                        res.send({
                                            success: false,
                                            status: 500, message: err.message
                                        })
                                    })
                            })
                            .catch(err => {
                                res.send({
                                    success: false,
                                    status: 500, message: err.message
                                })
                            })
                    }
                })
                .catch(err => {
                    res.send({
                        success: false,
                        status: 500, message: err.message
                    })
                })
        }
    }
}
const changeStatus = async (req, res) => {
    let validation = ""

    if (!req.body._id) {
        validation = "_id is required"
    }
    if (!req.body.status) {
        validation = "status is required"
    }
    if (!!validation) {
        res.send({
            success: false,
            status: 422, message: "Validation Error : " + validation
        })
    }
    else {

        

       
        userModel.findOne({ userId: req.body._id }).exec()
            .then(userData => {
                if (userData == null) {
                    res.send({
                        success: false,
                        status: 404, message: "User does not exist"
                    })
                }
                else {
                    userData.status = req.body.status
                    

                    userData.save()
                        .then(updatedUser => {
                            userModel.findOne({ _id: req.body._id }).exec()
                                .then(userData => {
                                    if (userData == null) {
                                        res.send({
                                            success: false,
                                            status: 404, message: "user Data not exist"
                                        })
                                    }
                                    else {
                                         userData.status = req.body.status

                                        userData.save()
                                            .then(updateduser => {
                                                res.send({
                                                    success: true,
                                                    status: 200, message: "Status Changed",
                                                    data: updateduser
                                                })
                                            })
                                            .catch(err => {
                                                res.send({
                                                    success: false,
                                                    status: 500, message: err.message
                                                })
                                            })
                                    }
                                })
                                .catch(err => {
                                    res.send({
                                        success: false,
                                        status: 500, message: err.message
                                    })
                                })
                        })
                        .catch(err => {
                            res.send({
                                success: false,
                                status: 500, message: err.message
                            })
                        })
                }
            })
            .catch(err => {
                res.send({
                    success: false,
                    status: 500, message: err.message
                })
            })
      
    }
}

module.exports = {add, all, single, update, changeStatus  }