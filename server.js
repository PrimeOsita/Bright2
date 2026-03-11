const express = require('express')
const PORT = 8975;
const sequelize = require('./database/database');
const teamRouter = require('./Routes/teamRouter') 
const playerRouter = require('./Routes/playerRouter')
const database = async () => {
    try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error.message);
}
}
database()
const app = express();
app.use(express.json())
app.use(teamRouter);
app.use(playerRouter)
app.listen(PORT, ()=>{
    console.log(`My server is running on PORT: ${PORT}`)
})