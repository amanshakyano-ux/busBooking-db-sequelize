const {Sequelize,DataTypes}= require('sequelize')
const sequelize = require('../utils/db-connection')
const Booking = sequelize.define("Booking",{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    type:{
        type:DataTypes.STRING,
        allowNull:false
    },
    date:{
        type:DataTypes.DATE,
        allowNull:false
    }
})

module.exports = Booking;