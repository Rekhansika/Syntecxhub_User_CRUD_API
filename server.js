const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

mongoose
.connect(process.env.MONGO_URL)
.then(()=>console.log("MongoDB connected Successfully"))
.catch((err)=>{
    console.log("MongoDB Connection Failed", err.message);
    process.exit(1);
})

app.use("/api/users", require("./routes/userRoutes"));


app.get("/",(req,res)=>{
    res.send("Backend is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
});

