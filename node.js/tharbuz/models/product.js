var mongoose=require('mongoose');
var productSchema = mongoose.Schema({
    ProductName:String,
    ProductPrice:Number,
    ProductDescription:String,
    ProductImage:String
})
module.exports=mongoose.model('product',productSchema);