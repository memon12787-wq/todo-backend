const express=require('express');
const mongoose=require('mongoose');
const dotenv=require('dotenv');
const TODO=require('./routes/todo');
dotenv.config();
const app=express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URL,{
}).then(()=>console.log("DB Connection Successfull!")).catch((err)=>{
    console.log(err);
});
//TODO ROUTES
app.use('/api/todo',TODO);

app.listen(process.env.PORT,()=>console.log(`Server is running on port ${process.env.PORT}`));

