import mongoose from "mongoose";

const connectDb =async () => {

 try {
     await mongoose.connect('mongodb://127.0.0.1:27017/ecommerceData')
      console.log('Connected Successfuly');
 } catch (error) {
   
    console.log('error is' + error) 
 }
}

export default connectDb