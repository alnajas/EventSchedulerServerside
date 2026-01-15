const express=require('express')

const userController=require('../controllers/userController')
const eventController=require('../Controllers/eventController')
 const router=express.Router()
 router.post('/api/register',userController.registerUser)
 router.post('/api/login',userController.loginUser)
  router.post('/api/addEvent',eventController.addEvent)
router.get('/api/getEvents',eventController.getEvents)
router.delete('/api/deleteEvent/:id',eventController.deleteEvent)
router.put('/api/updateEvent/:id',eventController.updateEvent)


 module.exports=router