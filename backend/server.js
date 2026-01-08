// import express  from "express"
// import cors from 'cors'
// import connectDB from "./config/db.js";
// //import { connectDB } from "./config/db.js"
// import userRouter from "./routes/userRoute.js"
// import foodRouter from "./routes/foodRoute.js"
// import 'dotenv/config'
// import cartRouter from "./routes/cartRoute.js"
// import orderRouter from "./routes/orderRoute.js"

// // app config
// const app = express()
// const port = process.env.PORT || 4000;


// // middlewares
// app.use(express.json())
// app.use(cors())

// // db connection
// connectDB()

// // api endpoints
// app.use("/api/user", userRouter)
// app.use("/api/food", foodRouter)
// app.use("/images",express.static('uploads'))
// app.use("/api/cart", cartRouter)
// app.use("/api/order",orderRouter)

// app.get("/", (req, res) => {
//     res.send("API Working")
//   });

// app.listen(port, () => console.log(`Server started on http://localhost:${port}`))


// import express from "express";
// import cors from "cors";
// import connectDB from "./config/db.js";
// import userRouter from "./routes/userRoute.js";
// import foodRouter from "./routes/foodRoute.js";
// import cartRouter from "./routes/cartRoute.js";
// import orderRouter from "./routes/orderRoute.js";
// import "dotenv/config";

// const app = express();
// const port = process.env.PORT || 4000;

// // middleware
// app.use(express.json());
// app.use(cors());

// // DB
// connectDB();

// // routes
// app.use("/api/user", userRouter);
// app.use("/api/food", foodRouter);
// app.use("/images", express.static("uploads"));
// app.use("/api/cart", cartRouter);
// app.use("/api/order", orderRouter);

// app.get("/", (req, res) => {
//   res.send("API Working");
// });

// app.listen(port, () =>
//   console.log(`Server started on http://localhost:${port}`)
// );



// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import connectDB from "./config/db.js";
// import userRouter from "./routes/userRoute.js";
// import foodRouter from "./routes/foodRoute.js";
// import cartRouter from "./routes/cartRoute.js";
// import orderRouter from "./routes/orderRoute.js";

// // 👇 FORCE dotenv to load backend/.env
// dotenv.config({ path: "./.env" });

// // app config
// const app = express();
// const port = process.env.PORT || 4000;

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRouter from "./routes/userRoute.js";
import foodRouter from "./routes/foodRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

dotenv.config({ path: "./.env" });

console.log("✅ Server file loaded");
console.log("PORT 👉", process.env.PORT);
console.log("MONGO_URI 👉", process.env.MONGO_URI);

const app = express();
const port = process.env.PORT || 4000;

// middlewares
app.use(express.json());
app.use(cors());

// DB connection
connectDB();

// routes
app.use("/api/user", userRouter);
app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(port, () => {
  console.log(`🚀 Server started on http://localhost:${port}`);
});

