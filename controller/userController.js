const db= require('../utils/db-connection')
const User = require('../models/users')

const getUsers = async(req,res)=>{
try{
     const user = await User.findAll()
     if(user.length === 0){
        res.status(404).send("User List is empty")
     }
     res.status(200).send(user)

}catch(error){
   res.status(500).send("there is problem in server")
} 
}
const addUser = async(req,res)=>{
      try{
        const{name,email} = req.body;
         const user  = await User.create({
            name:name,
            email:email
         })
         res.status(201).send(`User with name:${name} is created`)
      }catch(error){
        res.status(500).send("can't add user")
      }
}

module.exports= {getUsers,addUser }