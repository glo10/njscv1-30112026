import { documentation } from "../models/index-model.js";
export const getDocumentation = (_, res) => {
  res.json({ routes: documentation, version: "2.3.0" });
};