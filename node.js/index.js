var express = require('express');
var data = require('./data');
const e = require('express');
var app = express();
app.use(express.json());
var productList = data.getProducts();
app.get("/products", (req,res) => {
    res.send(productList)
})
    app.get("/product/:pid", (req, res) => {
        var pid = req.params.pid;
        res.send(productList.find(e => e.productId==pid));
    })
    app.delete("/product/:pid", (req, res) => {
        var pid = req.params.pid;
        var ind = productList.findIndex(e => e.productId == pid);
        productList.splice(ind, 1);
        res.send({ "status": "product deleted" });
    })
    app.post("/addproduct", (req, res) => {
        var newproduct = req.body;
        productList.push(newproduct);
        res.send({ "status": "product added!...." });
    })
    app.put("/update/:id",(req,res)=>{
        let i=req.params.id;
        let ind=productList.findIndex((e)=>e.productId==i)
        var newobj=req.body;
        productList.splice(ind,1,newobj)
        res.send({ "status": "product updated!...." });
    })
var port = 5000;
app.listen(port, () => {
    console.log(`server running on:http://localhost:${port}`)
})