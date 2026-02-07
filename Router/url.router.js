const express = require("express")

const router =express.Router()
const urlController =require('../controller/url.controller')

// all routes
router.post('/',urlController.generateUrl)
router.get('/:id',urlController.redirect)

module.exports = router