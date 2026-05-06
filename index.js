import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import productRouter from './routes/productRoute.js';
import userRouter from './routes/userRoute.js';
import jwt, { decode } from 'jsonwebtoken';
const app=express();

app.use(bodyParser.json())  //Ena request walh body ekhth adalh dewal karnnh kiyanh ekh mein kiyai
  // get, delete.. request aadiyah enneh body parser kiynh ekh atharing gihillh emh nisa requestwalth kalin meyh yediyh uthuya
app.use((req,res,next)=>{  //next kiyanh ekh daaneh body parsergen passeh ealagh galapenh kenath yawannh
    
    const tokenString =req.header('Authorization')
    if(tokenString!=null){
            const token= tokenString.replace('Bearer ','')
            
           

           jwt.verify(token,'cbc-batch-five#@2025',
                (err,decoded)=>{
                    if(decoded!=null){ //niwaradiwh decode unoth
                        req.user = decoded
                        next()
                    }else{
                        console.log("invalid token")
                        res.status(403).json({
                            message:"Invalid token"
                        })
                    }
                }
            )
            
            }else{
                next()
            }
            
        }
)
  
mongoose.connect("mongodb+srv://admin:123@cluster0.ghazq28.mongodb.net/?appName=Cluster0")
.then(()=>{
 
    console.log("Connected to the database")

}).catch(()=>{
    console.log("Database connection failed")
})


app.use('/products',productRouter)
app.use("/users",userRouter)



app.listen(5000,
    ()=>{
    console.log('Server is running on port 5000')
}
)


//authorization ekeh bearer token ekh athuleh thamai JWT token ekh dalah ewanneh

//ape projectS git th penneh repositories widihath weh

//commite ekak kiyanneh file ekakh ho kihipayakh karapu wenaskamah ho kihipayak

//apiath gitth kiyannh puluwan samahara files walath ha folderswalath karanh ewh ganan gannh epah kiyalah(ignore)
//ihatha de kereamath .gitignore kiyalh file ekak hadannh

//onh kenekth repotry ekh dagenh wadah karannh puluwan free source ekh thamai github kiyanneh

//pc ekai github ekai connect karannh cli.github.com kiyanh website ekata yanna cli.github eken meyh sidu karanu labai

// local repository ekeh thiyanh tikh remote repository ekhth yawanh ekath api kiyanwah github ekhth push karanawaai kiyalh kiyanwah