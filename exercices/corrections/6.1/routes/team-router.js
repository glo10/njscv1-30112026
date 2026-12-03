import express from "express";

import { checkIdMiddleware, validateTeamMiddleware } from "../middlewares/team-middleware.js";
import { findAll, findOne, save } from "../controllers/teams-controller.js";
const teamsRouter = express.Router(); // Création du router

teamsRouter.get("/", findAll);
teamsRouter.get("/:id", checkIdMiddleware, findOne);
teamsRouter.post("/", validateTeamMiddleware, save);
export default teamsRouter;
