const newsModel = require('./newsModel')

const add = async (req, res)=>{
    let validations = ""

    if(!req.body.title){
        validations += "title is Required "
    }
    // if(!req.body.categoryId){
    //     validations += "categoryId is Required "
    // }
    if(!req.body.description){
        validations += "description is Required "
    }
    // if(!req.body.video){
    //     validations += "video is Required "
    // }
    if(!req.files){
        validations += "images are Required "
    }

    if(!!validations){
        res.send({
            success:false,
            status:422,
            message:"Validation Error : "+validations
        })
    }
    else{
        let total = await newsModel.countDocuments()
        let news = new newsModel({
            autoId: total+1,
            // categoryId:req.body.categoryId,
            description:req.body.description,
            // images:"news/"+req.files
            // video:req.body.video,
            
        })
        news.images = req.files.map((x)=>{return "news/"+x.filename})

        news.save()
        .then((result)=>{
            res.send({
                success:true,
                status:200,
                message:"New news Created",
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
    newsModel.find(req.body).exec()
    .then((result)=>{
        res.send({
            success:true,
            status:200,
            message:"All news Loaded",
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
        newsModel.findOne({_id:req.body._id}).exec()
        .then((result)=>{
            if(result == null){
                res.send({
                    success:false,
                    status:404,
                    message:"news Does not exist"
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
        newsModel.findOne({_id:req.body._id}).exec()
        .then((result)=>{
            if(result == null){
                res.send({
                    success:false,
                    status:404,
                    message:"news Not Found"
                })
            }
            else{
                if(!!req.body.name) result.name = req.body.name
                if(!!req.body.image) result.image = req.body.image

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
        newsModel.findOne({_id:req.body._id}).exec()
        .then((result)=>{
            if(result == null){
                res.send({
                    success:false,
                    status:404,
                    message:"news Not Found"
                })
            }
            else{
                result.status = false

                result.save()
                .then((updatedData)=>{
                    res.send({
                        success:true,
                        status:200,
                        message:"Document Deleted",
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
module.exports = { add,all, single, update, deleteFun }