const router = require("express").Router();
const categoryController = require("../apis/category/categoryController");
const newsController = require("../apis/news/newsController");
const commentController = require("../apis/comment/commentController");
const viewerController = require("../apis/viewer/viewerController");
const pollsController = require("../apis/polls/pollsContoller");
const polloptionController = require("../apis/pollOption/polloptionController");
const polllikesController = require("../apis/pollLikes/polllikesController");
const ideasController = require("../apis/ideas/ideasController");

const userController = require("../apis/user/userController");

router.post("/user/login", userController.login);
router.post("/user/changePassword", userController.changePassword);



// =====================category=======================
router.post("/category/all", categoryController.all);
router.post("/category/single", categoryController.single);
// =====================category=======================
// =====================news=======================

router.post("/news/all", newsController.all);
router.post("/news/single", newsController.single);

// =====================news=======================

// comments

router.post("/comment/all", commentController.all);
router.post("/comment/single", commentController.single);
router.post("/comment/update", commentController.update);
router.post("/comment/add", commentController.add);

// comments

// viewer

router.post("/viewer/single", viewerController.single);
router.post("/viewer/update", viewerController.update);
router.post("/viewer/add", viewerController.add);

//viewer

// polls

router.post("/polls/all", pollsController.all);
router.post("/polls/single", pollsController.single);

// polls

// polloption

router.post("/polloption/all", polloptionController.all);

// polloption

// polllikes

router.post("/polllikes/single", polllikesController.single);
router.post("/polllikes/update", polllikesController.all);
router.post("/polllikes/add", polllikesController.add);
// polllikes

// ideas

router.post("/ideas/add", ideasController.add);
router.post("/ideas/all", ideasController.all);
router.post("/ideas/single", ideasController.single);
router.post("/ideas/update", ideasController.update);
router.post("/ideas/deleteFun", ideasController.deleteFun);
// ideas

router.all("**", (req, res) => {
  res.send({
    success: false,
    status: 404,
    message: "Invalid Address",
  });
});
module.exports = router;
