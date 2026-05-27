const express = require('express')
const app = express();
const mongoose = requir('mongoose')
mongoose.connect(mongodb+srv:khushidubeyofficial56_db_user:<rsJR6N9o0JgXkS2h>@cluster0.hchnpxm.mongodb.net/?appName=Cluster0)
app.use(express.json()) ;
const arr=[];

app.post('/addstudents' , function(req , res){
  arr.push( req.body )
  res.send("student added");
  console.log(arr);
 
  
})

app.listen(3000 , function(){
  console.log("server is running on port 3000");
})