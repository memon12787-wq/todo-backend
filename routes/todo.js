const express=require('express');
const router=express.Router();
const Todo=require('../models/todo');

//get all todos usirong get
router.get('/',async(req,res)=>{
    try{
        const todos=await Todo.find();  
        res.json(todos);
    }   catch(err){ 
        res.status(500).json({message:err.message});
    }
});

//create new todo using post
router.post('/',async(req,res)=>{
    const todo=new Todo({
        title:req.body.title,
        description:req.body.description,


    });    try{
        const newTodo=await todo.save();
        res.status(201).json(newTodo);

    }   catch(err){
        res.status(400).json({message:err.message});
    }
}); 


//get todo by id using get
router.get('/:id',async(req,res)=>{
    try{
        const todo=await Todo.findById(req.params.id);      
        if(todo==null){
            return res.status(404).json({message:'Todo not found'});
        }
        res.json(todo);
    }   catch(err){ 
        res.status(500).json({message:err.message});
    }   
});

//update todo by id using put
router.put('/:id',async(req,res)=>{
    try{
        const todo=await Todo.findById(req.params.id);
        if(todo==null){
            return res.status(404).json({message:'Todo not found'});
        }
        todo.title=req.body.title;
        todo.description=req.body.description;
todo.completed=req.body.completed;
todo.updatedAt=Date.now();
        const updatedTodo=await todo.save();
        res.json(updatedTodo);
    }   catch(err){
        res.status(400).json({message:err.message});
    }
});

//delete todo by id using delete
router.delete('/:id', async(req, res) => {
    try {
        const todo = await Todo.findByIdAndDelete(req.params.id);
        if(todo == null) {
            return res.status(404).json({message: 'Todo not found'});
        }
        res.json({message: 'Todo deleted'});
    } catch(err) {
        res.status(500).json({message: err.message});
    }
});
module.exports=router;