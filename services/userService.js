const fs = require('fs').promises
const path = require('path')

class userService {
    async #readDb(req, res) {
       const users =  JSON.parse(await fs.readFile(path.join(__dirname, '..', 'db', 'users.json'), 'utf-8')) 
        return users
    } 

    async #addToDB(data) {
        await fs.unlink(path.join(__dirname, '..', 'db', 'users.json'))
        await fs.writeFile(path.join(__dirname, '..', 'db', 'users.json'), JSON.stringify(data,  null, 2))
    }

    async getAllUsers() {
       const users = await this.#readDb()
       return users
    }

    async createUser(body) {
        const users = await this.#readDb()
        body.id = Date.now()
        users.push(body)

        this.#addToDB(users)
    }
}


module.exports = userService