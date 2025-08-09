import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";
import { connection } from "./database/connection";
import clienteRoutes from "./routes/clienteRoutes";
import produtoRoutes from "./routes/produtoRoutes";

dotenv.config();

const app: Application = express();
app.use(express.json());

// Rota inicial - Testa a conexão com o banco
app.get("/", async (req: Request, res: Response): Promise<Response> => {
  try {
    const [rows] = await connection.query("SELECT NOW() as hora_atual");
    return res.json(rows);
  } catch (error) {
    console.error("DEU ERRADO", error)
    return res.status(500).json({ error: "Erro no conectar ao banco" });
  }
});

// Rotas de clientes e produtos
app.use("/clientes", clienteRoutes);
app.use("/produtos", produtoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
