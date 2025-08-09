

import { connection } from '../database/connection';

export interface Cliente {
  id?: number;
  nome: string;
  email: string;
  produtos_id?: number | null;
}

export class ClienteModel {
  static async findAll() {
    const [rows] = await connection.query('SELECT * FROM clientes');
    return rows;
  }

  static async findById(id: number) {
    const [rows] = await connection.query('SELECT * FROM clientes WHERE id = ?', [id]);
    return rows;
  }

  static async create(cliente: Cliente) {
    const [result] = await connection.query(
      'INSERT INTO clientes (nome, email, produtos_id) VALUES (?, ?, ?)',
      [cliente.nome, cliente.email, cliente.produtos_id || null]
    );
    return result;
  }

  static async update(id: number, cliente: Cliente) {
    const [result] = await connection.query(
      'UPDATE clientes SET nome = ?, email = ?, produtos_id = ? WHERE id = ?',
      [cliente.nome, cliente.email, cliente.produtos_id || null, id]
    );
    return result;
  }

  static async delete(id: number) {
    const [result] = await connection.query('DELETE FROM clientes WHERE id = ?', [id]);
    return result;
  }
}
