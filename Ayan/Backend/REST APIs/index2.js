import express from 'express'
import fs from 'fs'
import { Student } from './Student.js'

const app = express()
app.use(express.json())

const FILE_PATH = './students.json'

// Helper functions to read and write data from JSON file
const getStudents = () => {
    if (!fs.existsSync(FILE_PATH)) {
        fs.writeFileSync(FILE_PATH, JSON.stringify([]))
    }
    const data = fs.readFileSync(FILE_PATH, 'utf-8')
    return JSON.parse(data)
}

const saveStudents = (students) => {
    // fs.writeFileSync(FILE_PATH, JSON.stringify(students, null, 2))
    fs.writeFileSync(FILE_PATH, JSON.stringify(students))
}

// get,post,put,delete (path,handler)

// Get all students
app.get('/student', (req, res) => {
    // res.send('<h1>Server Chal gya he</h1>')
    const students = getStudents()
    res.json(students)
})

// search student by id
app.get('/student/:id', (req, res) => {
    const id = req.params.id;
    const students = getStudents()
    const foundStudent = students.find(s => s.id == id)
    if (foundStudent) {
        res.json(foundStudent)
    } else {
        res.send('Data not found')
    }
})

// Add student
app.post('/student', (req, res) => {
    try {
        const data = req.body;
        const s = new Student(data.id, data.name, data.course)
        const students = getStudents()
        students.push(s)
        saveStudents(students)
        res.json(s);
        // res.send("Add student successfully")
    } catch (error) {
        res.json({ error: error.message });
    }
})

// Update student
app.put('/student/:id', (req, res) => {
    const id = req.params.id;
    const students = getStudents()
    const index = students.findIndex(s => s.id == id)
    if (index !== -1) {
        try {
            // const {id,name,course}=req.body;
            // const s=new Student(id,name,course)
            const data = req.body;
            const s = new Student(data.id, data.name, data.course)
            students[index] = s
            saveStudents(students)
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
    const students = getStudents()
    const index = students.findIndex(s => s.id == id)
    if (index !== -1) {
        students.splice(index, 1)
        saveStudents(students)
        res.send('Successfuly deleted')
    } else {
        res.send(`Data does not exis for id : ${id}`)
    }
})

app.listen(3000)
