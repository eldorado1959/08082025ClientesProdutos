

import { Request, Response } from 'express';
import { ProdutoModel, Produto } from '../models/produtoModel';

export class ProdutoController {
  static async getAll(req: Request, res: Response) {
    try {
      const produtos = await ProdutoModel.findAll();
      res.status(200).json(produtos);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar produtos.' });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const produto = await ProdutoModel.findById(Number(id));
      if (!Array.isArray(produto) || produto.length === 0) {
        return res.status(404).json({ error: 'Produto não encontrado.' });
      }
      res.status(200).json(produto[0]);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar produto.' });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const novoProduto: Produto = req.body;
      const result = await ProdutoModel.create(novoProduto);
      res.status(201).json({ message: 'Produto criado com sucesso!', id: (result as any).insertId });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao criar produto.' });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const produtoAtualizado: Produto = req.body;
      const result = await ProdutoModel.update(Number(id), produtoAtualizado);
      if ((result as any).affectedRows === 0) {
        return res.status(404).json({ error: 'Produto não encontrado.' });
      }
      res.status(200).json({ message: 'Produto atualizado com sucesso!' });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao atualizar produto.' });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await ProdutoModel.delete(Number(id));
      if ((result as any).affectedRows === 0) {
        return res.status(404).json({ error: 'Produto não encontrado.' });
      }
      res.status(200).json({ message: 'Produto excluído com sucesso!' });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao excluir produto.' });
    }
  }
}
