import { resolve, dirname} from "node:path";
import { fileURLToPath } from "node:url";

process.loadEnvFile(resolve(dirname(fileURLToPath(import.meta.url)), '..', '.env'));
const { PORT } = process.env;
export const documentation = [
  {
    route: "/teams",
    method: "GET",
    description: "GET teams",
    example: `GET http://localhost:${PORT}/teams`,
  },
  {
    route: "/teams/:id",
    method: "GET",
    description: "Get one team",
    schema: {
      id: "String",
    },
    example: `GET http://localhost:${PORT}/teams/1`,
  },
  {
    route: "/teams",
    method: "POST",
    description: "Add a new team",
    schema: {
      type: "application/json",
      body: {
        name: "string",
        country: "string",
      },
    },
    example: `POST http://localhost:${PORT}/teams body : { "name": "Marseille",  "country": "France" }`,
  },
  {
    route: "/teams/:id",
    method: "PUT",
    description: "Update the team from id",
    schema: {
      type: "application/json",
      body: {
        name: "string",
        country: "string",
      },
    },
    example: `PUT http://localhost:${PORT}/teams/1 body : { "name": "PSG",  "country": "France" }`,
  }
  //...etc.
];
