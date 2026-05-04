const express = require('express');
const app = express();

const port = 3000;


app.get('/',(req , resp)=>{
    resp.send("Hello; this is my first api create")
})

const products = [

]

app.get('/products',(req , resp)=>{
    resp.json({products:products})
})

app.listen(port , ()=>{
    console.log(`Server is running on port ${port}`)
})