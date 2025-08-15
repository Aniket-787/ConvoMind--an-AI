const userModel = require('../models/auth.models');
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')



async function getRegisterController(req, res) {
    res.render('register')
}

async function postRegisterController (req,res){
    const{username,email,password}=req.body;

    const isUserExist = await userModel.findOne({
        $or:[
            {username:username},
            {email:email}
        ]
    })

    if(isUserExist){
      return res.status(400).json({
        message:"User already exist with this username or email."
      })
    }

    const hashPassword = await bcrypt.hash(password,10);
    
    const user = await userModel.create({
        username:username,
        email:email,
        password:hashPassword
    })

    const token = jwt.sign({id:user._id},process.env.JWT_SECRET)

    res.cookie('token',token);

    res.redirect('/login')
};

async function getLoginController(req, res) {
    res.render('login');
}


async function postLoginController(req,res){
  const {identifier,password} = req.body

  const user = await userModel.findOne({
    $or:[
        {username:identifier},
        {email:identifier}
    ]
  })

 if(!user){
    return res.redirect('/login?error=User not found')
 }

 const isPasswordvalid = await bcrypt.compare(password,user.password);

 if(!isPasswordvalid){
     return res.redirect('/login?error=Invalid password');
 }

  const token = jwt.sign({id:user._id},process.env.JWT_SECRET)

  res.cookie('token',token)

  return res.redirect('/')


}

async function userLogout(req,res){
    res.clearCookie('token');
    return res.redirect('/login')
}


module.exports = {
    getRegisterController,
    postRegisterController,
    postLoginController,
    getLoginController,
    userLogout
}