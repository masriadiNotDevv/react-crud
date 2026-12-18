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
        status: true,
        message: "tes dari api"
    })
})

app.post('/register', async (req, res) => {
    console.log(`[POST /register] ${username} | ${number} | ${password}`)
    function send(isSucces, msg) {
        res.json({
            isSucces: isSucces,
            msg: msg
        })
    }
    const { username, number, password } = req.body
    try {

        const [getNumber] = await pool.query(
            'SELECT number FROM users where number = ?',
            [number]
        )
        // sanitasi guwah
        const numberIsUsed = getNumber.length > 0
        if (numberIsUsed) {
            send(false, `Nomor dengan ${number} sudah dgunakan user lain`)
        } else {
            const [result] = await pool.query(
                'INSERT INTO users (username, number, password) values (?,?,?)',
                [username, number, password]
            )
            send(true, "Berhasil membuat akun")
        }
    }
    catch (error) {
        return res.json(send(false, "terjadi kesalahan pada server"))
    }
})
app.listen(port, () => {
    console.log("Server berjalan di port " + port)
})