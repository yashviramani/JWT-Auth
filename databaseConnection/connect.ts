import mongoose from "mongoose";

mongoose.connect('mongodb://localhost:27017/brevity')
.then(()=> console.log("connected"))
.catch((err)=> console.log(err))

module.exports = mongoose;