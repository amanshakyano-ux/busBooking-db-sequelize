

const{Sequelize,DataTypes} = require('sequelize');
const sequelize = require("../utils/db-connection")
const Bus = sequelize.define("Bus",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
        allowNull:false
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    seats:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
})

module.exports = Bus;