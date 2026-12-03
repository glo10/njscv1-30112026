import * as model from "../models/teams-model.js";
export const findAll = (_, res) => {
  model
    .findAll()
    .then((teams) => res.status(200).json(teams))
    .catch(() => {
      res.status(500).json({ message: "Teams not found", success: false });
    });
};

export const findOne = (req, res) => {
  const { id } = req.params;
  model
    .findOne(id)
    .then((team) => {
      if (team && team.id) {
        res.status(200).json(team);
      } else {
        throw new Error(`Team with id ${id} not found`);
      }
    })
    .catch(({message}) => {
      res.status(404).json({ message, success: false });
    });
};

export const save = async (req, res) => {
  // team est ajouté par middleware validateTeamMiddleware() appelé par le router juste avant cette fonction
  const { team } = req; 
  model
    .save(team)
    .then((newTeam) => {
      if(newTeam) {
        res.status(201).json(newTeam)
      } else {
        throw new Error(`Failed to create a new team ${team.toString()}`)
      }
    })
    .catch(({message}) => {
      res.status(500).json({
        message,
        success: false,
      });
    });
};

export async function patch(id, partialData) {
  id = Number(id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid team id");
  }

  if (
    !partialData ||
    typeof partialData !== "object" ||
    Array.isArray(partialData)
  ) {
    throw new Error("Invalid team data");
  }

  const content = await readFile(filename, "utf8");
  const teams = JSON.parse(content);

  const index = teams.findIndex((t) => Number(t.id) === id);
  if (index === -1) {
    return null;
  }

  // On garde l'id et on copie ce qui avait avant plus le nouveau contenu, le nouveau contenu écrase les valeurs anciennes
  const updatedTeam = {
    ...teams[index],
    ...partialData,
    id: teams[index].id,
  };

  teams[index] = updatedTeam;
  await writeFile(filename, JSON.stringify(teams, null, 2), "utf8");
  return updatedTeam;
}

export async function update() {
  const { id } = req.params;
  id = Number(id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid team id");
  }

  if (!newData || typeof newData !== "object" || Array.isArray(newData)) {
    throw new Error("Invalid team data");
  }

  if (typeof newData.name !== "string" || newData.name.trim() === "") {
    throw new Error("Team name is required");
  }

  if (typeof newData.country !== "string" || newData.country.trim() === "") {
    throw new Error("Team country is required");
  }

  // Attention idéalement vérifier ici req.body possède les propriétés attendues en déhors de name et country
  model
    .update(id, req.body)
    .then((result) => {
      if (result && result.team) {
        res.status(200).json(team);
      } else {
        throw new Error("Team not found");
      }
    })
    .catch(({ message }) => {
      res.status(400).json({
        message,
        success: false,
      });
    });
}
