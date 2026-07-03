const express = require("express");
const router = express.Router();
const validateTitle = require("../middlewares/validateTitle");
const gamesController = require("../controllers/gamesController");

router.post("Hero/", validateTitle, gamesController.createHero);
router.get("Hero/", gamesController.getAllHero);
router.get("/Hero/:id", gamesController.getAllHeroID);
router.patch("/Hero/:id", gamesController.UpdateAllgHeroID);
router.delete("/Hero/:id", gamesController.DeleteAllHeroID);

module.exports = router;