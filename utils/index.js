const env = require('dotenv')
env.config()
const express = require('express')
const app = express()

const db = require('./db')
db()

app.use(express.json())

// import route

const url = require('./Router/url.router')

app.use('/url',url)


app.get('/',(req,res)=>{
    res.send('server is ready to serve')
})

app.listen(3000,()=>{
    console.log("server start")
})