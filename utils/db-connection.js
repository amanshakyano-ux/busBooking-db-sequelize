


const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('myBus', 'root', '972013', {
  host: 'localhost',
  dialect: 'mysql'
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection created');
  } catch (error) {
    console.log(error);
  }
};

connectDB();

module.exports = sequelize;



