import express from "express";

const app = express();
const port = Number(process.env.PORT) || 3001;

app.disable("x-powered-by");
app.use(express.json());

app.get("/api/club", (_request, response) => {
  response.json({
    name: "IKU Roverium",
    tagline: "Building a rover. Exploring what is possible.",
    mission:
      "We are a student team developing a Mars rover and preparing to compete in the European Rover Challenge.",
    challenge: "European Rover Challenge",
  });
});

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`IKU Roverium API listening on port ${port}`);
});