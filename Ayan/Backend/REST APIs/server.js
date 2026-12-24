import express from 'express'

const app = express()

app.use(express.json())

const student = new Map()

app.get('/', () => {

})

app.get('/student', (req, res) => {
    res.json([...student.values()])
})
 
app.get('/student/id', (req, res) => {
    const id = req.params.id;
    if (student.get(id)) {
        res.json(student.get(id))
    }
    else {
        res.send('Data not found')
    }
})
app.post('/student', (req, res) => {
    const s = req.body;
    student.set(s.id, s)
    res.json(s);
})
app.put('/student/:id', (req, res) => {
    const id = req.params.id;
    if (student.get(id)) {
        const s = req.body;
        student.set(id, s)
        res.json(s)
    }
    else {
        res.send(`Data dose not exist for id : ${id}`)
    }
})

app.delete('/student:id',(req,res)=>{
 const id=req.params.id;
 if(student.get(id)){
    student.delete(id)
    res.send("Deleted")
 }
 else{
    res.send(`Data dose not exist for id: ${id}`)
 }
})

app.listen(3000, () => {
    console.log('server is running')
})