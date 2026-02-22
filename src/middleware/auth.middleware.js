const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')

async function authMiddleware(req, res, next) {
    const { token } = req.cookies

    if (!token) {
        return res.status(401).json({ message: "unauthorized" })
    }

    try {
        const decode = await jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findById(decode.id)
        
        req.user = user
        // console.log('this is milldleware', req.user);
        next()
    }
    catch (err) {
        res.status(400).json({ message: "unauthorized" })
    }
}

module.exports = authMiddleware