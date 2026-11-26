import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.status(200).json({ status: 'API /alunos rodando com sucesso!' });
});

export default router;