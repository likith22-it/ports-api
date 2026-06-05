import express from "express";
import portsRouter from "./routes/ports.routes.js";
import { errorHandler } from "./utils/apiError.js";


const app=express();
app.use(express.json());
app.use("/",portsRouter);

const port = 3000;


app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});
app.get("/", (req, res) => {
  res.json({message:"Port Api running"});
});
//used to stop server from crashing 
app.use((_req,res) => {
    res.status(404).json({sucess:false,error:"route not found"});
});
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 