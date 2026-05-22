const pollsModel = require("./pollsModel");
const add = async (req, res) => {
  let validation = ''
  if (!req.body.title)
      validation += "title is required"
  if (!req.body.totalOptions)
      validation += "total is required"
  // if (!req.file)
  //     validation += "Photo is required"
  if (!req.body.pollStatus)
      validation += "Poll Status is required"
  if (!req.body.pollOptions )
      validation += "Poll Option is required"



  if (!!validation)
      res.send({ success: false, status: 500, message: validation })
  else {
      let total = await Poll.countDocuments()
      let polls = new Poll()

      polls.autoId = total + 1
      polls.title = req.body.title
      // polls.photo = "poll/"+req.file.photo
      polls.totalOptions = req.body.totalOptions
      polls.pollStatus = req.body.pollStatus

      let pollOptions;
      if(typeof req.body.pollOptions == 'string')
          pollOptions = JSON.parse(req.body.pollOptions)
      else
          pollOptions = req.body.pollOptions
     

      if(pollOptions.length == req.body.totalOptions )
      {    
      polls.save()
          .then(async pollData => {
             
              for(let x of pollOptions){
                  let pollOptionObj = new PollOption({
                      pollId:pollData._id,
                      option:x
                  })

                  await pollOptionObj.save()

              }

              res.send({ success: true, status: 200, message: "New polls Added", data: pollData })
          })
          .catch(err => {
              res.send({ success: false, status: 500, message: err.message })
          })
      }
      else{
          res.send({success:false, status:404, message:"Options must be equal to total options"})
      }
  }



}
const all = (req, res) => {
  req.body.status = true;
  pollsModel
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
    pollsModel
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
const update = (req, res) => {
  let validation = "";
  if (!req.body._id) {
    validation = "_id is required";
  }

  if (!!validation) {
    res.send({
      success: false,
      status: 422,
      message: "Validation Error : " + validation,
    });
  } else {
    pollsModel
      .findOne({ _id: req.body._id })
      .exec()
      .then((result) => {
        if (result == null) {
          res.send({
            success: false,
            status: 404,
            message: "poll Not Found",
          });
        } else {
          if (!!req.body.image) result.image = req.body.image;
          if (!!req.body.title) result.title = req.body.title;
          if (!!req.body.option) result.option = req.body.option;
          if (!!req.body.pollStatus) result.pollStatus = req.body.pollStatus;

          result
            .save()
            .then((updatedData) => {
              res.send({
                success: true,
                status: 200,
                message: "Document Updated",
                data: updatedData,
              });
            })
            .catch((err) => {
              res.send({
                success: false,
                status: 500,
                message: err.message,
              });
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

const deleteFun = (req, res) => {
  let validation = "";
  if (!req.body._id) {
    validation = "_id is required";
  }

  if (!!validation) {
    res.send({
      success: false,
      status: 422,
      message: "Validation Error : " + validation,
    });
  } else {
    pollsModel
      .findOne({ _id: req.body._id })
      .exec()
      .then((result) => {
        if (result == null) {
          res.send({
            success: false,
            status: 404,
            message: "poll Not Found",
          });
        } else {
          result.status = false;

          result
            .save()
            .then((updatedData) => {
              res.send({
                success: true,
                status: 200,
                message: "Document Deleted",
                data: updatedData,
              });
            })
            .catch((err) => {
              res.send({
                success: false,
                status: 500,
                message: err.message,
              });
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

module.exports = { add, all, deleteFun, update, single };
