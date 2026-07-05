const courseModel = require("../module/coursemodule");

// Session guard: only logged-in users can access course pages
const isLogin = (req, res, next) => {
    if (req.session.email) {
        next();
    } else {
        res.redirect("/login");
    }
};

// Display all courses
const displayCourse = async (req, res) => {
    try {
        const result = await courseModel.find();
        res.render("courses", { result, fullName: req.session.fullName });
    } catch (error) {
        console.log(error);
    }
};

// Show add-course form
const addForm = (req, res) => {
    res.render("addcourse");
};

// Insert a new course
const addCourse = async (req, res) => {
    try {
        const { courseName, trainerName, duration, fees } = req.body;
        await courseModel.create({ courseName, trainerName, duration, fees });
        res.redirect("/courses");
    } catch (error) {
        console.log(error);
    }
};

// Delete a course
const deleteCourse = async (req, res) => {
    try {
        await courseModel.findByIdAndDelete(req.params.id);
        res.redirect("/courses");
    } catch (error) {
        console.log(error);
    }
};

// Show edit form for a course
const editForm = async (req, res) => {
    try {
        const result = await courseModel.findById(req.params.id);
        res.render("editcourse", { result });
    } catch (error) {
        console.log(error);
    }
};

// Update a course
const updateCourse = async (req, res) => {
    try {
        const { courseName, trainerName, duration, fees } = req.body;
        await courseModel.findByIdAndUpdate(req.params.id, { courseName, trainerName, duration, fees });
        res.redirect("/courses");
    } catch (error) {
        console.log(error);
    }
};

module.exports = { isLogin, displayCourse, addForm, addCourse, deleteCourse, editForm, updateCourse };
