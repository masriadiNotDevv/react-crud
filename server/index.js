const express = require('express')
const cors = require('cors')
const app = express()
const port = 3000
const pool = require('./db')
app.use(cors())
app.use(express.json())

app.get('/tes', (req, res) => {
    console.log(`[GET /tes] ${req.ip}`)
    res.json({
        status : true,
        message : "tes dari api"
    })
})

app.post('/register', (req, res) => {
    const {username, email, number, password} = req.body
    console.log(`[POST /register] ${username} | ${email} | ${number} | ${password}`)
    res.json({
        msg : "berhasil"
    })
})

app.listen(port, () => {
    console.log("Server berjalan di port " + port)
})