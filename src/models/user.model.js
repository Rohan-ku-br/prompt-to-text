const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullname:{
        firstname:{
            type:String,
            require:true,
        },
        lastname:{
            type:String,
            require:true
        }
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String
    }
})

const userModel = mongoose.model('user', userSchema);

module.exports = userModel