import express from 'express';
import { getUserResumes, registerUser } from '../controllers/userController.js';
import { loginUser } from '../controllers/userController.js';
import { getUserById } from '../controllers/userController.js';
import protect from '../middlewares/authMiddleware.js';
//import authMiddleware from "./middleware/authMiddleware.js";
const userRouter = express.Router();

userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
userRouter.get('/data',protect,getUserById);
userRouter.get('/resumes',protect,getUserResumes)

export default userRouter;