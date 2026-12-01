import { app } from "./app-https.js";

const PORT = 4443;
app.listen(PORT, function () {
  console.log(`Application tourne sur https://localhost:${PORT}`);
});
