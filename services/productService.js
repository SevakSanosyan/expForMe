const fs = require('fs').promises
const path = require('path')

class productService {
   async #readDb(req, res) {
     const products = await fs.readFile(path.join(__dirname, '..', 'db', 'products.json'), 'utf-8')

     return products
    }

    async getAllProducts () {
        const products = await this.#readDb()
        return JSON.parse(products) 
    }
}


module.exports = productService