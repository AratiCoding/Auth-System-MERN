require("dotenv").config();
const express = require("express"); 
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors({origin :"http://localhost:5173", credentials :true}));
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",require("./routes/authRoutes"));

app.listen(process.env.PORT,()=>{
    console.log("server running on port",process.env.PORT)
})