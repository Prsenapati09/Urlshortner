const { nanoid } = require('nanoid');

const url = require('../model/url.model')

const generateUrl = async (req,res)=>{
    const body = req.body

    if(!body.url){
        res.status(400).json({
            success:false,
            message:"Url required send the url"
        })
    }
    const shotrid = nanoid(8)

    await url.create({
        shotrid,
        redirectURL:body.url,
        visitHistory:[]
    })

    return res.json({id:shotrid})
}

// redirecturl

const redirect = async (req,res)=>{
    const {id} = req.params.id

    const details = await url.findOneAndUpdate({id},
        {
            $push:{
                visitHistory:{
                    timestamp:Date.now()
                }
            },
        }
    );
    
    return res.redirect(details.redirectURL)

}


module.exports ={
    generateUrl,
    redirect
}
