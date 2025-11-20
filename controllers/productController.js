class productController {
    async getAllProducts (req, res, next) {
        // req.app.locals.
        try {
            const products  = await req.app.locals.services.products.getAllProducts()


            res.render('index', {products})
        } catch (error) {
            res.json(error)
        }
    }
}