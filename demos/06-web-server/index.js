import { app } from "./app.js";

const PORT = 3100;
app.listen(PORT, function () {
  console.log(`Application tourne sur http://localhost:${PORT}`);
});
