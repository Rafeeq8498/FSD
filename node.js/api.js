var http = require('http');
var data = require('./data');
var productList = data.getProducts();


var server = http.createServer((req, res) => {
    if (req.url == "/hello" && req.method == "POST") {
        res.end("Hello world");
    }
    else if (req.url == "/products" && req.method == "GET") {
        res.writeHead(200, { "content-type": "application/json" })
        res.end(JSON.stringify(productList))
    }
    else if (req.url == "/addproducts" && req.method == "POST") {
        let newproduct = "";
        req.on("data", (chunk) => {
            newproduct += chunk;
        })
        req.on("end", () => {
            productList.push(JSON.parse(newproduct));
        })
        res.writeHead(201, { "content-type": "application/json" })
        res.end("product added successfully");
    }
    else if (req.url.startsWith("/product/") && req.method == "DELETE") {
        var pid = req.url.split("/")[2];
        var ind = productList.findIndex((e) => e.productId == pid)
        if (ind == -1) {
            res.end("Element not found")
        }
        else {
            productList.splice(ind, 1);
            res.end("deleted successfully");
        }
    }
    else if (req.url.startsWith("/filterproducts/") && req.method == "GET") {
        var maxprice = req.url.split("/")[2]
        var filtered = productList.filter((e) => e.productPrice < maxprice);
        res.end(JSON.stringify(filtered));
    }
    else if (req.url == "/updateProduct" && req.method == "PUT") {
        let updateProduct = "";
        req.on("data", (chunk) => {
            updateProduct += chunk;
        })
        req.on("end", () => {
            updateProduct = JSON.parse(updateProduct);
            var ind = productList.findIndex(e => e.productId == updateProduct.productId);
            if (ind != -1) {
                productList.splice(ind, 1, updateProduct);
                res.end("product updated successfully");
            }
            else {
                res.end("product not found");
            }

        })
    }


    else {
    res.writeHead(404, { "content-type": "application/text" })
    res.end("requsted resource not found")
}
})


var port = 4300;
server.listen(port, () => {
    console.log(`server is running on :http://localhost:${port}`);
})