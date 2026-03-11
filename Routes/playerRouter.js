const express = require('express')
const { createPlayer, getAllPlayer, getOnePlayer } = require('../controllers/playercontroller')
const Router = express.Router()
Router.post('/createPlayer', createPlayer)
Router.get('/allPlayer', getAllPlayer)
Router.get('/Oneplayer/:id', getOnePlayer)

module.exports = Router