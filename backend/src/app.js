const express = require ('express');
const indexRoutes = require('./routes/index.routes');
const authRouter = require('./routes/auth.routes');
const cookieParser  =require('cookie-parser');
const path = require('path');

const app = express();
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs');
app.use(express.static('public'));
app.use('/', indexRoutes);
app.use('/auth',authRouter)

module.exports = app;