import buildServer from "./app";

const app = buildServer();

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`server started in http://localhost:${PORT}`);
});
