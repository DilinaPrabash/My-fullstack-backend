//model files thamai database ekath ekkh sambandh wanneh



import mongoose from "mongoose";

const productSchema = mongoose.Schema(
    {
      productId:{
        type :String,
        required:true,
        unique:true
      },
      name :{
        type :String,
        required:true   
      },
      altNames :[
        {type : String} //alternative names godak thiyanh nish mewage array ekak widihath hadah gannh
      ],
      description :{
        type :String,
        required:true   
      },
      
      images :[
               {type :String} //images godak thiyh nish mewage array ekak widihath hadah gannh
      ],
      labelledprice :{
        type :Number,
        required:true   
      },
      price :{
        type :Number,
        required:true   
      },
      stock :{
        type :Number,
        required:true
      },
      isAvailable :{
        type :Boolean,
        required:true,
        default: true
      },
       
    });

const Product = mongoose.model("products", productSchema);

export default Product;


//alternative names
//products walth adalh wistharh thiyh gannh array ekak onh wenoh
//products walth adalh images walh url thiynh array ekak thiyh gannh onh

//mulinmah model ekh hadalh passeh anith ewah hadannonh

//memh model ekh sambandh wanneh database ekeh thiyenh collection ekath ekkh