//product kiyanh ekath adalh functions ehmh dannh controller ekh athh



import Product from "../models/product.js";
import {isAdmin} from "./userController.js";

export async function getProducts(req, res) {

    try{
        if(isAdmin(req)){
                 const products = await Product.find();
                 res.json(products);
        }else{
            const products = await Product.find({isAvailable:true});
            res.json(products);
        }
       
    }catch(err){
        res.json({
            message:"Failed to fetch products",
            error:err
        })
    }
}


export function saveProduct(req, res) {

    if(!isAdmin(req)){
        res.status(403).json({
            message:"You are not athorized to add a product"
        })
        return 
    }

    const product = new Product(
        req.body    //object ekh loku nish kelinmh body ekhmh yodh atha
    );

    product.save().then(() => {
        res.json({
            message: "Product added successfully",
            
        });
    }).catch(() => {
        res.json({
            message: "Failed to add product",
        });
    });
}   

export async function deleteProduct(req, res) {
    if(isAdmin(req)){
        res.status(403).json({
            message:"You are not athorized to delete a product"
        })
        return
    }
    try{
        await Product.deleteOne({productId : req.params.productId});
        res.json({
            message:"Product deleted successfully"
        })
    }catch(err){
        res.status({
            message:"Failed to delete product",
            error:err
        })
    }
}



//function ekak run karanawanm thamai warahan dannneh
//ehemh nathuwh wenh kenkth run karannh yawanahwanm warahn dan nh

//.then.catch walath wadah async ekh hodah wenneh ekh readable wei

//.then.catch ha async yanh dekhmh wadagath wei

