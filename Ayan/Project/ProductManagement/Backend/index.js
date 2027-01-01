import express from 'express'
import fs from 'fs'
import cors from 'cors'
import {User} from './User.js'
import { Product } from './Product.js'

const app=express()
app.use(cors())
app.use(express.json())


const FILE_PATH = './students.json'

const loadData = () => {
    if (!fs.existsSync(FILE_PATH)) {
        return new Map()
    }
    const data = fs.readFileSync(FILE_PATH, 'utf-8')
    if (!data) return new Map()
    return new Map(JSON.parse(data))
}

const saveData = (userData) => {
    fs.writeFileSync(FILE_PATH, JSON.stringify([...userData], null, 2))
}

const userData = loadData()

app.get('/',(req,res)=>{
    res.send("Server chal gya he.......")
})

app.get('/all-users',(req,res)=>{
    res.json([...userData.values()])
})

app.post('/signup',(req,res)=>{
    const d=req.body;
    const u=new User(d.name,d.email,d.password)
    userData.set(u.email,u)
    saveData(userData)
    res.json(u)
})
app.post('/login',(req,res)=>{
    const d=req.body;
    const u=userData.get(d.email);
    if(u.email==d.email && u.password==d.password){
        res.json(u)
    }else{
        // res.send('Invalid username or password')
        res.json({'error':'Invalid username or password'})
    }
})

// Product add krne wali API
app.post('/add-product',(req,res)=>{
    const data=req.body;
    const product=new Product(data.productid,data.productname,data.price,data.qty)
    res.send(product)

})


app.listen(3000)
