const express = require("express");
const session = require("express-session");
const methodOverride = require("method-override");
const { ConnectDb } = require("./db");

const userRouter = require("./router/userrouter");
const courseRouter = require("./router/courserouter");

const app = express();
ConnectDb();
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method"));

app.use(session({
    secret: "test",
    resave: false,
    saveUninitialized: false
}));
app.use("/", userRouter);
app.use("/", courseRouter);

app.listen(4000, () => {
    console.log("running...");
});
