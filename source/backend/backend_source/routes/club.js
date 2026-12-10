import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    name: "IKU Roverium",
    tagline: "Building a rover. Exploring what is possible.",
    mission:
      "We are a student team developing a Mars rover and preparing to compete in the European Rover Challenge.",
    challenge: "European Rover Challenge",
    subteams: ["Mechanical", "Electronics", "Software", "Science", "Business & PR"],
    socials: {
      instagram: "https://instagram.com/ikuroverium",
      linkedin: "https://linkedin.com/company/iku-roverium",
      github: "https://github.com/iku-roverium",
    },
  });
});

export default router;
