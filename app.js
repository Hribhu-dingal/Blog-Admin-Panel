const dotenv = require('dotenv').config()
const express = require('express')
const dbCon = require('./app/config/dbcon')
const ejs = require('ejs')
const path = require('path')
const flash = require('connect-flash')
const session = require('express-session')
const cookieParser = require('cookie-parser')

const app = express()
dbCon()

app.use(session({
    cookie: {
        maxAge: 60000
    },
    secret: "ajiejcoidqwjdoi",
    resave: false,
    saveUninitialized: false
}));


app.set('view engine','ejs')
app.set('views','views')

app.use(express.json())
app.use(express.static('public'))
app.use('/uploads',express.static(path.join(__dirname, 'uploads')));
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))
app.use(flash())


const navChange = require('./app/middleware/navChange')
app.use(navChange)

const AdminRoute = require('./app/routes/admin/AdminRouter')
app.use('/admin',AdminRoute)

const frontendRoute = require('./app/routes/frontend/FrontendRouter')
app.use(frontendRoute)

const port = 3010

app.listen(port, () => {
    console.log(`Server running successfully at ${port}`)
})