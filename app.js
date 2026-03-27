import express from "express";
import * as controller from "./controllers/albumsControllers.js";
const PORT = 3030;

const app = express();
app.use(express.json());

app.listen(PORT, () => {
  console.log("App is listening on port ", PORT);
});
app.get("/albums", controller.getAllAlbums);
app.get("/albums/:id", controller.getAlbumById);
app.post("/albums", controller.saveNewAlbum);
app.put("/albums/:id", controller.modifyExistingAlbumById);
app.patch("/albums/:id", controller.overwriteExistingAlbumById);
app.delete("/albums/:id", controller.deleteAlbumById);

