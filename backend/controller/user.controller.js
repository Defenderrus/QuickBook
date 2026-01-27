const db = require('../db')
class UserContoller {
    async createUser(req, res) {
        const {} = req.body
        const newPerson = await db.query('INSERT INTO user () values () RETURNING *', [])
        res.json = newPerson
    }
    async getUsers(req, res) {
        const users = await db.query('SELECT * FROM user')
        res.json(users.rows)
    }
    async getOneUser(req, res) {
        const id = req.params.id
        const user = await db.query('SELECT * FROM user WHERE id = $1', [id])
        res.json(user.rows[0])
    }
    async updateUser(req, res) {
        const {} = req.body
        const user = await db.query('UPDATE user SET username = $1 WHERE id = $2 RETURNING *', [])
        res.json(user.rows[0])
    }
    async deleteUser(req, res) {
        const id = req.params.id
        const user = await db.query('DELETE * FROM user WHERE id = $1', [id])
        res.json(user.rows[0])
    }
}

module.exports = new UserContoller()