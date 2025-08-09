

import { Request, Response } from 'express';
import { ClienteModel, Cliente } from '../models/clienteModel';

export class ClienteController {
  static async getAll(req: Request, res: Response) {
    try {
      const clientes = await ClienteModel.findAll();
      res.status(200).json(clientes);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar clientes.' });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const cliente = await ClienteModel.findById(Number(id));
      if (!Array.isArray(cliente) || cliente.length === 0) {
        return res.status(404).json({ error: 'Cliente não encontrado.' });
      }
      res.status(200).json(cliente[0]);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar cliente.' });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const novoCliente: Cliente = req.body;
      const result = await ClienteModel.create(novoCliente);
      res.status(201).json({ message: 'Cliente criado com sucesso!', id: (result as any).insertId });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao criar cliente.' });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const clienteAtualizado: Cliente = req.body;
      const result = await ClienteModel.update(Number(id), clienteAtualizado);
      if ((result as any).affectedRows === 0) {
        return res.status(404).json({ error: 'Cliente não encontrado.' });
      }
      res.status(200).json({ message: 'Cliente atualizado com sucesso!' });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao atualizar cliente.' });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await ClienteModel.delete(Number(id));
      if ((result as any).affectedRows === 0) {
        return res.status(404).json({ error: 'Cliente não encontrado.' });
      }
      res.status(200).json({ message: 'Cliente excluído com sucesso!' });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao excluir cliente.' });
    }
  }
}
