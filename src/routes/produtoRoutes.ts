

import { Router } from 'express';
import { ProdutoController } from '../controllers/produtoController';

const router = Router();

router.get('/', ProdutoController.getAll);
router.get('/:id', ProdutoController.getById);
router.post('/', ProdutoController.create);
router.put('/:id', ProdutoController.update);
router.delete('/:id', ProdutoController.delete);

export default router;
