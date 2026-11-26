import { Router } from "express";
import alunosRoutes from "./alunosroutes.js";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({ status: "API / rodando com sucesso!" });
});

router.use("/alunos", alunosRoutes);

export default router;
