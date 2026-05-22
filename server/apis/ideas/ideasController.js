const ideasModel = require("./ideasModel");

const all = (req, res) => {
  req.body.status = true;
  ideasModel
    .find(req.body)
    .exec()
    .then((result) => {
      res.send({
        success: true,
        status: 200,
        message: "All Documents Loaded",
        total: result.length,
        data: result,
      });
    })
    .catch((err) => {
      res.send({
        success: false,
        status: 500,
        message: err.message,
      });
    });
};
const single = (req, res) => {
  let validation = "";
  if (!req.body._id) {
    validation += " _id is required ";
  }

  if (!!validation) {
    res.send({
      success: false,
      status: 422,
      message: "Validation Error " + validation,
    });
  } else {
    ideasModel
      .findOne({ _id: req.body._id })
      .exec()
      .then((result) => {
        if (result == null) {
          res.send({
            success: false,
            status: 404,
            message: "idea Does not exist",
          });
        } else {
          res.send({
            success: false,
            status: 200,
            message: "Single Document Loaded",
            data: result,
          });
        }
      })
      .catch((err) => {
        res.send({
          success: false,
          status: 500,
          message: err.message,
        });
      });
  }
};

const add = async (req, res)=>{
  let validations = ""

  if(!req.body.title){
      validations += "title is Required "
  }
  if(!req.body.video){
      validations += "video is Required "
  }
  if(!req.body.discription){
      validations += "discription is Required "
  }
  if(!req.body.viewerId){
      validations += "viewerId is Required "
  }
  // if(!req.body.image){
  //     validations += "image is Required "
  // }

  if(!!validations){
      res.send({
          success:false,
          status:422,
          message:"Validation Error : "+validations
      })
  }
  else{
      let total = await ideasModel.countDocuments()
      let ideas = new ideasModel({
          autoId: total+1,
          title:req.body.title,
          video:req.body.video,
          discription:req.body.discription,
          viewerId:req.body.viewerId,
          // image:req.body.image
          
      })
      ideas.save()
      .then((result)=>{
          res.send({
              success:true,
              status:200,
              message:"New ideas Created",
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
      ideasModel.findOne({_id:req.body._id}).exec()
      .then((result)=>{
          if(result == null){
              res.send({
                  success:false,
                  status:404,
                  message:"ideas Not Found"
              })
          }
          else{
              if(!!req.body.title) result.title = req.body.title
              if(!!req.body.discription) result.discription = req.body.discription
              if(!!req.body.image) result.image = req.body.image
              if(!!req.body.video) result.video = req.body.video
              if(!!req.body.viewerId) result.viewerId = req.body.viewerId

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
      ideasModel.findOne({_id:req.body._id}).exec()
      .then((result)=>{
          if(result == null){
              res.send({
                  success:false,
                  status:404,
                  message:"ideas Not Found"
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

module.exports = { all, single, add,update,deleteFun }
