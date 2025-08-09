

import mysql from "mysql2/promise";
import { env } from "../config/env";


export const connection = mysql.createPool({
  host: env.DB_HOST,
  user: env.DB_USER,
  password: "",
  database: env.DB_NAME
});


