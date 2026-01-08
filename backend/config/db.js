// import mongoose from "mongoose";

// export const  connectDB = async () =>{

//     await mongoose.connect('mongodb+srv://sachinsahni702_db_user:Sachin@8521@sachin.myobjzb.mongodb.net/restaurantDB?retryWrites=true&w=majority').then(()=>console.log("DB Connected"));
   
// }



import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("MONGO_URI VALUE 👉", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("MongoDB Connection Failed ❌");
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDB;


// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.
