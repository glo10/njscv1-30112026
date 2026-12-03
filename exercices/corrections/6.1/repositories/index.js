import TeamModel from "../models/schemas/team-model.js";
import TeamRepository from "./team-repository.js";
export const teamRepository = new TeamRepository(TeamModel);
