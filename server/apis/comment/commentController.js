const commentModel = require("./commentModel");

const add = async (req, res) => {
  let validations = "";

  if (!req.body.comment) {
    validations += " Comment is required ";
  }

  if (!!validations) {
    res.send({
      success: false,
      status: 422,
      message: "Validation Error : " + validations,
    });
  } else {
    let total = await commentModel.countDocuments();
    let comment = new commentModel({
      autoId: total + 1,
      newsId: req.body.newsId,
      viewerId: req.body.viewerId,
      comment: req.body.comment,
    });
    comments
      .save()
      .then((result) => {
        res.send({
          success: true,
          status: 200,
          message: "New comment Created",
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
    commentModel
      .findOne({ _id: req.body._id })
      .exec()
      .then((result) => {
        if (result == null) {
          res.send({
            success: false,
            status: 404,
            message: "comment Does not exist",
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

const all = (req, res) => {
  req.body.status = true;
  commentModel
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
    commentModel
      .findOne({ _id: req.body._id })
      .exec()
      .then((result) => {
        if (result == null) {
          res.send({
            success: false,
            status: 404,
            message: "comment Not Found",
          });
        } else {
          if (!!req.body.comment) result.comment = req.body.comment;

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
    commentModel
      .findOne({ _id: req.body._id })
      .exec()
      .then((result) => {
        if (result == null) {
          res.send({
            success: false,
            status: 404,
            message: "comment Not Found",
          });
        } else {
          result.status = false;

          result
            .save()
            .then((updatedData) => {
              res.send({
                success: true,
                status: 200,
                message: "comment Deleted",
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

module.exports = { add, single, deleteFun, all, update };
