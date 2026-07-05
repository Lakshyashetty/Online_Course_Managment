const express = require("express");
const {isLogin,displayCourse,addForm,addCourse,deleteCourse,editForm,updateCourse} = require("../controller/coursecontroller");

const router = express.Router();

router.get("/courses", isLogin, displayCourse);

router.get("/addcourse", isLogin, addForm);
router.post("/addcourse", isLogin, addCourse);

router.delete("/delete/:id", isLogin, deleteCourse);

router.get("/editcourse/:id", isLogin, editForm);
router.put("/updatecourse/:id", isLogin, updateCourse);

module.exports = router;
