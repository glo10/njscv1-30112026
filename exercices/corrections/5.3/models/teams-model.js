import { dirname, resolve } from "node:path";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const filename = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "data",
  "teams.json",
);

export async function findAll() {
  return readFile(filename)
    .then((content) => JSON.parse(content))
    .catch(() => []); // une promesse qui retourne un tableau vide
}

export async function findOne(id) {
  return readFile(filename)
    .then((content) => JSON.parse(content))
    .then((teams) => {
      return teams.find((t) => parseInt(t.id, 10) === parseInt(id, 10));
    })
    .catch(() => null) // idem que return null;
}

export async function save(team) {
  if (!team) {
    return null;
  }
  let teams = [];
  try {
    teams = await readFile(filename).then((content) =>
      JSON.parse(content.toString()),
    );
  } catch (error) {
    teams = [];
  }
  team.id = teams.length + 1;
  teams.push(team);
  return writeFile(filename, JSON.stringify(teams, null, 2))
    .then(() => team) // () => team idem que function(team) { return team }
    .catch(() => {
      return null
    });
}

export async function update(id, newData) {
  try {
    const content = await readFile(filename);
    let teams = JSON.parse(content.toString());

    const index = teams.findIndex(
      (t) => parseInt(t.id, 10) === parseInt(id, 10),
    );
    if (index === -1) {
      throw new Error("Team not found");
    }

    teams[index] = { ...teams[index], ...newData, id: teams[index].id };
    await writeFile(filename, JSON.stringify(teams, null, 2));

    return { team: teams[index] };
  } catch (error) {
    return error;
  }
}
