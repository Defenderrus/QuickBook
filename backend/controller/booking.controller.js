class BookingController {
    async createBooking(req, res) {
        const {} = req.body
        const newBooking = await db.query('INSERT INTO booking () VALUES () RETURNING *', [])
        res.json(newBooking.rows[0])
    }
    async getBooking(req, res) {
        const id = req.query.id
        const bookings = await db.query('SELECT * FROM booking WHERE user_id = $1', [id])
        res.json(bookings.rows[0])
    }
}

module.exports = new BookingController()