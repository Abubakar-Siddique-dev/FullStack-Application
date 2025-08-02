require("dotenv").config(); // Load environment variables from .env file
const express = require("express");
const cors = require("cors"); 
const app = express();

const authRoute = require("./router/auth-router");
const contactRoute = require("./router/contact-router");

const connectDB = require("./utils/db");
const errorMiddleware = require("./middlewares/error-middleware");

const corsOptions = {
  origin: "http://localhost:5173", //  this is your frontend Vite URL
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true //  lowercase 'c' — it's case-sensitive!
};


app.use(cors(corsOptions)); // Enable CORS for all routes

app.use(express.json()); // Middleware to parse JSON bodies


app.use("/api/auth", authRoute);
app.use("/api/form", contactRoute);


app.use(errorMiddleware);


// app.get("/", (req, res) => {

//     res.status(200).send("welcome to the mern stak using routing");
// });

const PORT = 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    
  });
});
