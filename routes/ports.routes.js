import { Router } from "express";
import { getAllPorts, getPortByCode ,deletePost,createPost} from "../controllers/ports.controller.js";


const router=Router();
router.get("/ports",getAllPorts);
router.get("/:code",getPortByCode);
router.post("/ports",createPost);
router.get("/",(req,res) => res.json({message:"TODO"}));
router.get("/:code",(req,res) => res.json({message:"TODO"}));
router.post("/",(req,res) => res.json({message:"TODO"}));
router.delete("/:code",deletePost);

export default router;