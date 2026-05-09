const express = require('express');
const productsData = require('./products.json');
const cors = require('cors');
const {config} = require('dotenv');
const app = express();
app.use(cors());

config();
const port = process.env.PORT || 4000;
const products = productsData.products;

app.get('/',(req , resp)=>{
    resp.send("Hello; this is my first api creation")
})

app.get('/products',(req , resp)=>{
    resp.json({products:products})
})

app.listen(port , ()=>{
    console.log(`Server is running on port ${port}`)
})

