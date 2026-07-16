const mongoose = require("mongoose")
const uniqueValidator = require("mongoose-unique-validator").default || require("mongoose-unique-validator")

const userSchema = new mongoose.Schema({
     name: String,
     email: {
          type: String,
          unique: true
     },
     password: String,
})

userSchema.plugin(uniqueValidator, { message: 'this email already exit' })

const usermodel = mongoose.model("users", userSchema);

module.exports = usermodel