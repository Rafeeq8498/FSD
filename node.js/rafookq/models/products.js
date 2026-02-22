var mongoose=require('mongoose');
var ProductSchema=mongoose.Schema({
    productName:String,
    productPrice:Number,
    productDescription:String,
    productImage:String
})

var productList=mongoose.model('product',ProductSchema); 
module.exports=productList;