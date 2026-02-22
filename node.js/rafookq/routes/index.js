var express = require('express');

var productList=require('../models/products');

var router = express.Router();


router.use(express.json());

 router.get("/productss",(req,res)=>{
  productList.find({})
  .then((docs)=>res.send(docs))
  .catch((err)=>console.log(err));
 })
 router.patch("/update",(req,res)=>{
    productList.findOneAndUpdate({_id:req.body._id},{...req.body})
    .then(()=>res.send({"status":"updated successfully"}))
    .catch((err)=>console.log(err))
 })


module.exports = router;
