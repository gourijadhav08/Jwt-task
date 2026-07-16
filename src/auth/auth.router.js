const express = require("express")
const model = require("../model/user.model");
const usermodel = require("../model/user.model");
const authRouter = express.Router()

authRouter.post("/register", async(req,res) => {
    try {
        const { email, name, password } = req.body

        const user = await usermodel.create({ email, password, name })

        res.status(201).json({
             message: "hey its created",
             user
        })
    } catch (error) {
        if (error.name === "ValidationError") {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ message: errors[0] });
        }
        res.status(500).json({ message: "Internal server error", error });
    }
});



module.exports = authRouter