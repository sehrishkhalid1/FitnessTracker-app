import express from 'express';
import userController from '../controllers/user';

const router = express.Router();


router.get('/steps/:userId', userController.getDataByUserId);
router.get('/getAll', userController.getAllUsers);


export default router;
