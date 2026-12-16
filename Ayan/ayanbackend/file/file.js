import fs from "fs"
console.log("starting")
fs.writeFile("xyz.txt",(err,data)=>{
    if(err){
        console.log(err)
    }
    console.log("Data :"+data)
}) 