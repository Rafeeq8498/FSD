var http=require('http');
var data=require('./data');
var productList=data.getProducts();


var server=http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"application/json"})

    if(req.url=="/hello" && req.method=="POST"){
        let new data="";
        
    }
    else if(req.url=="/products" && req.method=="GET") {
        res.end(JSON.stringify(productList))
    }
})
var port=4300;
server.listen(port,()=>{
    console.log(`server is running on :http://localhost:${port}`);
})