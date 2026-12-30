import express from 'express'
import fs from 'fs'
import { Student } from './Student.js'

const app = express()
app.use(express.json())

const FILE_PATH = './students.json'

// File se read karke wapas Map banane ke liye
const loadMap = () => {
    if (!fs.existsSync(FILE_PATH)) {
        return new Map()
    }
    const data = fs.readFileSync(FILE_PATH, 'utf-8')
    return new Map(JSON.parse(data))
}

// Map ko file me save karne ke liye
const saveMap = (mapData) => {
    fs.writeFileSync(FILE_PATH, JSON.stringify([...mapData], null, 2))
}

// Server start hone par file se data Map me load ho jayega
const student = loadMap()

// get,post,put,delete (path,handler)

// Get all students
app.get('/student', (req, res) => {
    // res.send('<h1>Server Chal gya he</h1>')
    res.json([...student.values()])
})

// search student by id
app.get('/student/:id', (req, res) => {
    const id = req.params.id;
    if (student.get(id)) {
        res.json(student.get(id))
    } else {
        res.send('Data not found')
    }
})

// Add student
app.post('/student', (req, res) => {
    try {
        // const {id,name,course}=req.body;
        // const s=new Student(id,name,course)
        const data = req.body;
        const s = new Student(data.id, data.name, data.course)
        // const s=req.body;
        student.set(String(s.id), s)
        saveMap(student) // Map ko file me save kiya
        res.json(s);
        // res.send("Add student successfully")
    } catch (error) {
        res.json({ error: error.message });
    }
})

// Update student
app.put('/student/:id', (req, res) => {
    const id = req.params.id;
    if (student.get(id)) {
        try {
            // const {id,name,course}=req.body;
            // const s=new Student(id,name,course)
            const data = req.body;
            const s = new Student(data.id, data.name, data.course)
            student.set(String(s.id), s)
            saveMap(student) // Updated Map ko file me save kiya
            res.json(s);
        } catch (error) {
            res.json({ error: error.message });
        }
    } else {
        res.send(`Data does not exis for id : ${id}`)
    }
})

// delete student
app.delete('/student/:id', (req, res) => {
    const id = req.params.id;
    if (student.get(id)) {
        student.delete(id)
        saveMap(student) // Delete ke baad Map ko file me save kiya
        res.send('Successfuly deleted')
    } else {
        res.send(`Data does not exis for id : ${id}`)
    }
})

app.listen(3000)
    