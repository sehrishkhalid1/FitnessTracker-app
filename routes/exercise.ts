import express from "express";
import exerciseController from "../controllers/exercise";

const router = express.Router();

router.post("/", exerciseController.create);
router.get("/getAll/:date", exerciseController.getAll);
router.get("/:userId/:date", exerciseController.getAllById); //getAll exercise by userId
router.post("/update/:exerciseId", exerciseController.update);
router.get("/getComments", exerciseController.getAllComments);
router.post("/createComment/:userId/:exerciseId", exerciseController.createComment);
router.get('/calendar', exerciseController.calendar);
router.delete('/delete/:exerciseId', exerciseController.delete);



export default router;
