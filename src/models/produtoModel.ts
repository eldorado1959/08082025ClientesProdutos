

import { connection } from '../database/connection';

export interface Produto {
  id?: number;
  descricao_prod: string;
  valor_prod: number;
  quantidade_prod: number;
}

export class ProdutoModel {
  static async findAll() {
    const [rows] = await connection.query(
      `SELECT p.*, c.nome AS cliente_nome 
       FROM produtos p
       LEFT JOIN clientes c ON c.produtos_id = p.id`
    );
    return rows;
  }

  static async findById(id: number) {
    const [rows] = await connection.query(
      `SELECT p.*, c.nome AS cliente_nome 
       FROM produtos p
       LEFT JOIN clientes c ON c.produtos_id = p.id
       WHERE p.id = ?`,
      [id]
    );
    return rows;
  }

  static async create(produto: Produto) {
    const [result] = await connection.query(
      'INSERT INTO produtos (descricao_prod, valor_prod, quantidade_prod) VALUES (?, ?, ?)',
      [produto.descricao_prod, produto.valor_prod, produto.quantidade_prod]
    );
    return result;
  }

  static async update(id: number, produto: Produto) {
    const [result] = await connection.query(
      'UPDATE produtos SET descricao_prod = ?, valor_prod = ?, quantidade_prod = ? WHERE id = ?',
      [produto.descricao_prod, produto.valor_prod, produto.quantidade_prod, id]
    );
    return result;
  }

  static async delete(id: number) {
    const [result] = await connection.query('DELETE FROM produtos WHERE id = ?', [id]);
    return result;
  }
}

