const express = require('express');
const app = express()

// get, post, put, delete (path,handler)  REST APIs
app.get('/', (req, res) => {
  res.send('<h1>Hello World</h1>')
})

app.get('/about', (req, res) => {
  res.send('<h1>I am About</h1>')
})

app.get('/home', (req, res) => {
  res.send('<h1>I am Home</h1>')
})

app.get('/student/:name', (req, res) => {
  res.send(`<h1>I am ${req.params.name}</h1>`)
})

// app.get('/student/ashab', (req, res) => {
//   res.send('<h1>I am Ashab</h1>')
// })
app.listen(5000)


// npm init -y
// npm i express