import mongoose from "mongoose";


const userSchema = mongoose.Schema({
    email :{
        type: String,
        required: true,
        unique: true   //email ekh ekkenatai thiyennh puluwn nisah unique kiyalh dalah thiyenneh

    },  
    firstName:{
        type: String,
        required: true //firstName ekh aniwaryen onh nisah required kiyalh dalah thiyenneh
    },
    lastName: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role :{
        type :String,
        required: true,
        default: "customer" // default dunnhmh role ekh dun nathnm auto customer kiynh ekh labeh
    },
    isBlocked :{
        type :Boolean,
        required: true,
        default: false
    },
    img :{
        type :String,
        required: false,
        default: "https://cdn-icons-png.flaticon.com/512/149/149071.png"//  image ekak dun nathnam default meyh fill weh
        }
});

const User= mongoose.model("users", userSchema);    

export default User 

//user model ekh muling hadannh
//ealagath usercontroller ekh hadannh
//ealagath user route ekh hadannh