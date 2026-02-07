const mongoose = require("mongoose")

const UrlSchema = new mongoose.Schema({
    shotrid:{
        type:String,
        required:true,
        unique:true,
    },
    redirectURL :{
        type:String,
        require:true
    },
    visitHistory:[{timestamp:{type:Number}}]
},{timestamps:true}
)

const URL = mongoose.model("Urls",UrlSchema)

module.exports= URL