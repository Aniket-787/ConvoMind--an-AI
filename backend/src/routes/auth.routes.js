const express = require('express');
const {postRegisterController,getRegisterController,postLoginController,getLoginController,userLogout} = require('../controllers/auth.controller')
const router = express.Router();

router.route('/register')
.post(postRegisterController)
.get(getRegisterController)

router.route('/login')
.post(postLoginController)
.get(getLoginController)

router.route('/logout')
.get(userLogout)
module.exports = router