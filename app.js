const express = require('express');
const productsData = require('./products.json');
const cors = require('cors');
const {config} = require('dotenv');
const app = express();
app.use(express.json());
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


app.post('/add-product', (req , resp)=>{
    const {name, price} = req.body;

    const newProduct = {id: products.length + 1, name, price};
    products.push(newProduct);
    resp.status(201).json({product: newProduct});
});



app.listen(port , ()=>{
    console.log(`Server is running on port ${port}`)
})

