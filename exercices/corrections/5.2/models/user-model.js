async function findAll() {
  return fetch("https://api.github.com/users").then((res) => res.json());
}

async function findOne(login) {
  return fetch(`https://api.github.com/users/${login}`).then((data) =>
    data.json(),
  );
}

module.exports = {
  findAll,
  findOne,
};
