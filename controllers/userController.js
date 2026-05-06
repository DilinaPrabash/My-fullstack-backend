// 

import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export function createUser(req, res) {
    if(req.body.role == "admin"){
        if(req.user != null){
            if(req.user.role != "admin"){
                res.status(403).json({
                    message : "You are not authorized to create an admin accounts"
                })
                return  //methanh return ekh dammeh nathnm yath tikh run wei eyh walakweamath return yodanu labai
            }else{
                res.status(403).json({
                    message : "You are not authorized to create an admin accounts.Please login first"
                })
                return
            }
        }
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 10);//password hasing ekh 10 parak karannh kiyanh ek mein kiyaweh

    const user = new User({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        password: hashedPassword, //hashed karapu password ekh yodah atha
        role: req.body.role,
    })

    user
        .save()
        .then(() => {
            res.json({
                message: "User added succefully"
            });
        })
        // .catch(()=>{
        //     res.json({
        //         message: "Failed to add user"
        //     });
        // })
        .catch((error) => {
            console.error(error);
            res.status(500).json({
                message: "Failed to add user",
                error: error.message
            });
        });

}

export function loginUser(req, res) { //login user kiyanh function ekh hadah atha
    const email = req.body.email
    const password = req.body.password

    User.findOne({ email: email }).then( //email ekhth adalh user kenek innawadh kiyalh balai
        (user) => {
            if (user == null) {
                res.status(404).json({
                    message: "User not found"
                })
            } else {
                const isPasswordCorrect = bcrypt.compareSync(password, user.password)//pasword ekh haridh waradidah kiyalh balannh puluwn
                if (isPasswordCorrect) {
                    const token = jwt.sign({
                        email: user.email,
                        firstName: user.firstName,
                        lastName: user.lastName,  //mema wistharah token ekei atha
                        role: user.role,
                        img: user.img
                    },
                        "cbc-batch-five#@2025"//JWT token ekei password ekh
                    )
                //ihathah password ekh dealh wistharh enncript karannh atha
                //login unahmh usergeh information thyanh token ekak enneh wenah kenekth memh wistharah balanh bh
                    res.json({
                        message: "Login successful",
                        token : token
                    })
                } else {
                    res.status(401).json({
                        message: "Invalid password"
                    })
                }
            }
        }
    )
}

export function isAdmin(req){ //aadmin kenekdh kiyalh balanh ekh kihipah thanakh sidu karannh wenh nisah eyh function ekak widihatah wadah karai
    if(req.user == null){
        return false
    }

    if(req.user.role != "admin"){
        return false
    }
    return true
}

//testing commit

//loginuser function haduwath wadak nh ewh route ekath dannath onh

//hasing kiyanh de website ekakh kalaah uthuya

//hashing kiyanh ekh mehedi 10 parak karai emh nish salting awashya wanneh natha
//hash kareh nathnam database ekh balanh kenath user password ehemh balannh puluwan wei


//mulinmh hadanh eken admin account ekak hadah gannh 
//eath passeh isAdmin ewh hadannh