const express = require('express')
const app = express();
app.use(express.json()) ;

app.post('/addstudents' , function(req , res){
  console.log(req.body);
})
app.listen(3000 , function(){
  console.log("server is running on port 3000");
})