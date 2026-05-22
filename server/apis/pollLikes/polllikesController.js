const polllikesModel = require('./polllikesModel')

const add = async (req, res) => {
  let validation = ''

  if (!req.body.viewerId)
      validation += "viewerId is required"
  if (!req.body.optionId)
      validation += "optionId is required"
  if (!req.body.pollId)
      validation += "pollId is required"

  if (!!validation)
      res.send({ success: false, status: 500, message: validation })
  else {
      let prevLike = await PollLike.findOne({viewerId:req.body.viewerId, pollId:req.body.pollId})
      if(prevLike==null){
      let total = await PollLike.countDocuments()
      let polllike = new PollLike()

      polllike.autoId = total + 1
      polllike.viewerId = req.body.viewerId
      polllike.optionId = req.body.optionId
      polllike.pollId = req.body.pollId


      polllike.save()
          .then(async data => {
              let pollOptions = await PollOption.find({pollId:req.body.pollId})
              let totalPollLikes = await PollLike.countDocuments({pollId:req.body.pollId})
              let optionPollLike = await PollLike.countDocuments({optionId:req.body.optionId})

              for(let obj of pollOptions){
                  if(obj._id == req.body.optionId){
                      obj.pollCount = optionPollLike
                      obj.percentage = optionPollLike/totalPollLikes*100
                  }
                  else{
                      obj.percentage = obj.pollCount/totalPollLikes*100
                  }

                  await obj.save()
              }

              res.send({success:true, status:200, message:"Like Added"})
          })
          .catch(err => {
              res.send({ success: false, status: 500, message: err.message })
          })

      }
      else{
          res.send({success:false, status:409, message:"Already Attempted"})
      }
  }



}
const all = (req, res) => {
    req.body.status = true;
    polllikesModel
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
      polllikesModel
        .findOne({ _id: req.body._id })
        .exec()
        .then((result) => {
          if (result == null) {
            res.send({
              success: false,
              status: 404,
              message: "poll Does not exist",
            });
          } else {
            res.send({
              success: true,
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

  

  module.exports = { all,single,add}