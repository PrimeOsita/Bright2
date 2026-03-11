const express = require('express')
const { createPlayer, getAllPlayer, getOnePlayer, deletePlayer } = require('../controllers/playercontroller')
const Router = express.Router()
Router.post('/createPlayer', createPlayer)
Router.get('/allPlayer', getAllPlayer)
Router.get('/Oneplayer/:id', getOnePlayer)
Router.delete('/deletePlayer/:id', deletePlayer)

module.exports = Router