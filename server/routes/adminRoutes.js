const router = require("express").Router();

const multer = require('multer')

const categoryStorage = multer.diskStorage({
    destination:(req, file, cb)=>{
        cb(null, 'server/public/category')
    },
    filename:(req, file, cb)=>{
        let picname = file.fieldname+ "_" + Date.now() + "_"+file.originalname
        cb(null, picname)
    }
})

const categoryUpload = multer({storage:categoryStorage})

// ---------------categoryUPload----------
// ---------------newsupload-------------

const newsStorage = multer.diskStorage({
  destination:(req, file, cb)=>{
      cb(null, 'server/public/news')
  },
  filename:(req, file, cb)=>{
      let picname = file.fieldname+ "_" + Date.now() + "_"+file.originalname
      cb(null, picname)
  }
})

const newsUpload = multer({storage:newsStorage})
// ---------------newsupload-------------




const categoryController = require("../apis/category/categoryController");
const newsController = require("../apis/news/newsController");
const commentController = require("../apis/comment/commentController");
const ideasController = require("../apis/ideas/ideasController");
const pollsController = require("../apis/polls/pollsContoller");
const polloptionController = require("../apis/pollOption/polloptionController");
const polllikesController = require("../apis/pollLikes/polllikesController");
const viewerController = require("../apis/viewer/viewerController");
const userController = require('../apis/user/userController')

router.post('/user/login', userController.login)
router.post('/user/changePassword', userController.changePassword)

// =====================category=========================
router.post("/category/add",categoryUpload.single("image"), categoryController.add);
router.post("/category/all", categoryController.all);
router.post("/category/single", categoryController.single);
router.post("/category/update", categoryController.update);
router.post("/category/deleteFun", categoryController.deleteFun);
// =====================category=========================

//======================views============================

router.post("/viewer/all", viewerController.all);
router.post("/viewer/single", viewerController.single);
router.post("/viewer/changeStatus", viewerController.changeStatus);

//======================views============================

//======================news============================
router.post("/news/add",newsUpload.array("images"), newsController.add);
router.post("/news/deleteFun", newsController.deleteFun);
router.post("/news/single", newsController.single);
router.post("/news/all", newsController.all);
router.post("/news/update", newsController.update);
//======================news============================

//======================comments============================
router.post("/comment/add", commentController.add);
router.post("/comment/deleteFun", commentController.deleteFun);
router.post("/comment/single", commentController.single);
//======================comments============================

//======================newsIdea============================
router.post("/ideas/all", ideasController.all);
router.post("/ideas/all", ideasController.single);
//======================newsIdea============================

//======================polls============================
router.post("/polls/add", pollsController.add);
router.post("/polls/deleteFun", pollsController.deleteFun);
router.post("/polls/single", pollsController.single);
router.post("/polls/all", pollsController.all);
router.post("/polls/update", pollsController.update);

//======================polls============================

//======================pollOption============================
router.post("/polloption/add", polloptionController.add);
router.post("/polloption/deleteFun", polloptionController.deleteFun);
router.post("/polloption/single", polloptionController.single);
router.post("/polloption/all", polloptionController.all);
router.post("/polloption/update", polloptionController.update);

//======================pollOption============================

//======================polllikes============================

router.post("/polllikes/single", polllikesController.single);
router.post("/polllikes/all", polllikesController.all);

//======================polllikes============================

router.all("**", (req, res) => {
  res.send({
    success: false,
    status: 404,
    message: "Invalid Address",
  });
});

module.exports = router;
