
import express from "express";

import httpError  from "./middlware/httpError";


const app = express();

app.get("/",(req,res)=>{
    res.end("helloooo")
});

// undefine routes //

  app.use((req,res)=>{

    res.json("request not found")
  });

  //centralize error handling //

   app.use ((req,res,next)=>{

    if (res.headersSent){

        next (error);

        res.status (error.statuscode||500).json({error:error.message || intend server error })
    }


   })

   const tasklist =[{

    id:1,
    tasklist:"learn",
    description:"leran new things"
   }
   {
    id:2,
    tasklist:"progarmming",
    description:"practice progarmming"

   }
]

app .get("/tasklist",(req,res,next)=>{
    if(tasklist.length==0){

        res.status(200).json({message:"=="})
    }
    res.status(200).json({success:true,message:"completed",total:"tasklist.length",tasklist})
})


const port=5000;
app.listen(port,(err)=>{

    if(err){

        return console.log(err);
    }

    console.log (` server is running on port ${port}`);
});
