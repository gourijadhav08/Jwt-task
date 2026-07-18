require('dotenv').config({ path: './src/.env' })
const app = require('./src/app')
const connectToDB = require("./src/config/database")

connectToDB().then(()=>{
    app.listen(3000,()=>{
        console.log('its ruinng yoyoy');
    })
})
   

