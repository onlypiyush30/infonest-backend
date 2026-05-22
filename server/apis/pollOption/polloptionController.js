const polloptionModel = require('./polloptionModel')

const add = async (req, res) => {
    let validations = "";
  
    if (!req.body.percentage) {
      validations += "percentage is Required ";
    }
    if (!req.body.option) {
      validations += "option is Required ";
    }
  
    if (!!validations) {
      res.send({
        success: false,
        status: 422,
        message: "Validation Error : " + validations,
      });
    } else {
      let total = await polloptionModel.countDocuments();
      let polls = new polloptionModel({
        autoId: total + 1,
        pollId:total+1,
        percentage: req.body.percentage,
        option: req.body.option,
        
      });
      polls
        .save()
        .then((result) => {
          res.send({
            success: true,
            status: 200,
            message: "New polls Created",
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
    }
  };
  
  const all = (req, res) => {
    req.body.status = true;
    polloptionModel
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
      polloptionModel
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
      polloptionModel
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
            if (!!req.body.option) result.option = req.body.option;
            if (!!req.body.percentage) result.percentage = req.body.percentage;
  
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
      polloptionModel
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