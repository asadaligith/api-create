const express = require('express');
const productsData = require('./products.json');
const app = express();

const port = 3000;
const products = productsData.products;

app.get('/',(req , resp)=>{
    resp.send("Hello; this is my first api create")
})

app.get('/products',(req , resp)=>{
    resp.json({products:products})
})

app.listen(port , ()=>{
    console.log(`Server is running on port ${port}`)
})