
const mongoose = require("mongoose")

function connectToDB(){

     return mongoose.connect(process.env.MONGO_URI)
     .then(()=>{
        console.log("✅ Connected to DB successfully!")
     })
     .catch((err)=>{
        console.log("❌ DB connection error:", err.message)
        console.log("👉 Check: Is MongoDB running? Is MONGO_URI correct in .env?")
     })
}

module.exports = connectToDB;