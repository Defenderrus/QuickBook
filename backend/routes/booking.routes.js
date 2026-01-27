const Router = require('express')
const router = new Router()
const bookingController = require('../controller/booking.controller')


router.post('/booking', bookingController.createBooking)
router.get('/booking', bookingController.getBooking)


module.exports = router