const Bus = require('../models/buses');
const {Op} = require('sequelize')
const sequelize = require('../utils/db-connection');


const addBus = async(req,res)=>{
 try{
  
    const{name,seats} = req.body;
     await Bus.create({
        name:name,
        seats:seats
    })
    res.status(201).send(`Bus with name:${name} added!!`)

 }catch(error){
    res.status(500).send(error)
 }
}

const getBus = async (req,res)=>{
  
    try{
       const{id} = req.params;
       const bus =  await Bus.findByPk( id)
       if(!bus){
        res.status(404).send("There is no bus!!")
       }
       res.status(200).send(bus)
    }catch(error){
        res.status(500).send(error.message)
    }
}
const availableBus = async (req,res)=>{
  
    try{
    
       const bus =  await Bus.findAll( {
        where:{
            seats:{

                [Op.gte]:10
            }
        }
       })
    //    if(bus.length === 0){
    //     res.status(404).send("There is no bus!!")
    //    }
       res.status(200).send(bus)
    }catch(error){
        res.status(500).send(error.message)
    }
}

module.exports = {addBus,getBus,availableBus}