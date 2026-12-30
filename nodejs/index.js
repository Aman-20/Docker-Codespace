//const dotenv = require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path")

const app = express();
const PORT = 3000


app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")))

//const MONGO_URI = process.env.MONGO_URI;
const MONGO_URI = "mongodb://admin:qwerty@localhost:27017/?authSource=admin";

mongoose.connect(MONGO_URI, { dbName: "docker" }).then(() => {
    console.log("connected to mongoDB..");
}).catch((err) => {
    console.log("mongodb error", err);
});


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    pass: {
        type: String,
        required: true,
    }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);


app.get("/", (req, res) => {
    res.render("index");
});


app.get("/getuser", async (req, res) => {
    const user = await User.find();
    res.json({ user });
});


app.post("/adduser", async (req, res) => {
    const { name, email, pass } = req.body;
    if (!name || !email || !pass) {
        return res.json({ error: "filled required details" });
    }

    await User.create({
        name,
        email,
        pass
    });

    res.send("user created successfully");
});


app.listen(PORT, () => {
    console.log(`connected to port ${PORT}`);
});