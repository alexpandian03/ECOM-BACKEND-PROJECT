const express =require("express")
const app=express()
app.use(express.json())
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
//TEST API 
app.get("/",(req,res)=>{
 res.json("API working")
})


//API --> 1 :GET -ALL Products
app.get("/products",async(req,res)=>{
//step 1: data from fd

//step 1: db logic
const product_data=await prisma.product.findMany()


//step 1: data to fd
res.status(200).json({message:"Fetch all data",data:product_data})
})

app.get("/products/:product_id",async(req,res)=>{
    //step 1--> data from fd
    const data=req.params;
    //step 2-->db logic
    try{
    const product_id=await prisma.product.findUnique(
        {
            where:{
                product_id:data.product_id
            },
            
                include:{
                    review:true
                }
        })
         //step 3-->data to fd
         res.status(200).json({message:"get data with product_id",data:product_id})
    
    }catch(err){
         res.status(500).json({message:"internal error",err:err})   
    }
   
})


app.listen(3002)