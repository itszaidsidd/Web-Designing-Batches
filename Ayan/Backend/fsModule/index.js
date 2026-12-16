import fs from "fs"

// console.log(fs)

console.log("starting")

// fs.writeFileSync('abc.txt','Ayan is a good boy. abc')
// console.log('Successfuly Created')

fs.writeFile("abc2.txt","Lubna is good girl", ()=>{
    console.log("file created")
    fs.readFile('abc2.txt',(err,data)=>{
        if(err){
            console.log(err)
        }
        // console.log(data.toString())
        console.log("Data : "+data)
    })
})
let text=' Aqsa is also good girl'
fs.appendFile('abc2.txt',text,(e,d)=>{
    console.log(d)
})


// npm init -y
// npm i fs