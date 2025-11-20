class userCntroller {
    async getAllUsers(req, res, next) {
        try {
            const users = await req.app.locals.services.users.getAllUsers()


            res.render('index', {users})
        } catch (error) {
            res.json(error)
        }
    }

    async createUser(req, res, next) {
        try {
            const {body} = req
            
            ////
            } catch (error) {
            res.json(error)
        }
    }
}

module.exports = userCntroller