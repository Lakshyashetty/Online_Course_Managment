const userModel = require("../module/usermodule");
const bcryptjs = require("bcryptjs");

// Show registration form
const regform = (req, res) => {
    res.render("register");
};

// Handle registration
const register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        const hashPassword = await bcryptjs.hash(password, 10);
        await userModel.create({ fullName, email, password: hashPassword });
        res.redirect("/login");
    } catch (error) {
        console.log(error);
        res.redirect("/");
    }
};

// Show login form
const logform = (req, res) => {
    res.render("login");
};

// Handle login (authenticate by email + password)
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (user && (await bcryptjs.compare(password, user.password))) {
            req.session.email = user.email;
            req.session.fullName = user.fullName;
            res.redirect("/dashboard");
        } else {
            res.redirect("/login");
        }
    } catch (error) {
        console.log(error);
        res.redirect("/login");
    }
};

// Dashboard (protected)
const dashboard = (req, res) => {
    if (req.session.email) {
        res.render("dashboard", { fullName: req.session.fullName });
    } else {
        res.redirect("/login");
    }
};

// Logout - destroy session
const logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
};

module.exports = { regform, register, logform, login, dashboard, logout };
