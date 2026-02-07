
const mongoose = require('mongoose')
const { db } = require('../model/url.model')

const connection= async ()=>{
    const url = process.env.MONGODB_url

    mongoose.connect(url)
    const dbconnection = mongoose.connection

    dbconnection.on('connected',()=>{
        console.log("Database connected")
    })
    dbconnection.on('diconnected',()=>{
        console.log("Databse not connected")
    })

    dbconnection.on('error',(err)=>{
        console.log("error",err)
    })
}

module.exports= connection