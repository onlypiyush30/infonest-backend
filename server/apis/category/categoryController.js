const categoryModel = require('./categoryModel')


const add = async (req, res)=>{
    let validations = ""

    if(!req.body.name){
        validations += "Name is Required "
    }

    if(!req.file){
        validations += "Image is  Required "
    }


    if(!!validations){
        res.send({
            success:false,
            status:422,
            message:"Validation Error : "+validations
        })
    }
    
    else{
        console.log(req.file)
        let total = await categoryModel.countDocuments()
        let category = new categoryModel({
            autoId: total+1,
            name:req.body.name,
            image:"category/"+req.file.filename
            
        })
        // .populate()


        category.save()
        .then((result)=>{
            res.send({
                success:true,
                status:200,
                message:"New Category Created",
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
}
const all = (req, res)=>{
     req.body.status = true
     categoryModel.find(req.body).exec()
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
        categoryModel.findOne({_id:req.body._id}).exec()
        .then((result)=>{
            if(result == null){
                res.send({
                    success:false,
                    status:404,
                    message:"Category Does not exist"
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
const update = (req, res)=>{
    let validation = ""
    if(!req.body._id){
        validation = "_id is required"
    }

    if(!!validation){
        res.send({
            success:false,
            status:422,
            message:"Validation Error : "+validation
        })
    }
    else{
        categoryModel.findOne({_id:req.body._id}).exec()
        .then((result)=>{
            if(result == null){
                res.send({
                    success:false,
                    status:404,
                    message:"Category Not Found"
                })
            }
            else{
                if(!!req.body.name) result.name = req.body.name
                if(!!req.files) result.files = req.files

                result.save()
                .then((updatedData)=>{
                    res.send({
                        success:true,
                        status:200,
                        message:"Document Updated",
                        data:updatedData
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

const deleteFun = (req, res)=>{
    let validation = ""
    if(!req.body._id){
        validation = "_id is required"
    }

    if(!!validation){
        res.send({
            success:false,
            status:422,
            message:"Validation Error : "+validation
        })
    }
    else{
        categoryModel.findOne({_id:req.body._id}).exec()
        .then((result)=>{
            if(result == null){
                res.send({
                    success:false,
                    status:404,
                    message:"Category Not Found"
                })
            }
            else{
                result.status = false

                result.save()
                .then((updatedDocument)=>{
                    res.send({
                        success:true,
                        status:200,
                        message:"Document Deleted",
                        data:updatedDocument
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
module.exports = { add,all, single, update, deleteFun }