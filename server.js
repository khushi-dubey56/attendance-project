const express = require('express')
const app = express();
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