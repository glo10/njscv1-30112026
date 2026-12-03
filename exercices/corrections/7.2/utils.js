export const randomName = (max = 10) => {
  let name = "";
  for (let i = 0; i < max; i++) {
    const random = Math.floor(Math.random() * 25);
    name += String.fromCharCode(97 + random);
  }
  return name;
};
export const randomId = () => {
  return Math.floor(Math.random() * 1000) + 5; // s'assurer que l'id sera >5 pour éviter conflit avec les data provider de départ
};
