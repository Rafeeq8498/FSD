var express = require('express');
var router = express.Router();
var product=require('../models/product');
router.get("/products",(req,res)=>{
  product.find({})
  .then((docs)=>res.send(docs))
  .then((err)=> console.log(err))
})



module.exports = router;
