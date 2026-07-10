const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    description:String,

    location:String,

    date:{
        type:Date,
        required:true
    },

    seats:{
        type:Number,
        default:100
    }

},{timestamps:true});

module.exports = mongoose.model("Event",eventSchema);