import * as SQLite from 'expo-sqlite';


// Abre (ou cria) o banco de dados no celular
export async function getDBConnection() {
  const db = await SQLite.openDatabaseAsync('produtos.db');
  return db;
}


// Cria a tabela se ainda não existir
export async function createTable(db) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS produtos (
      id    INTEGER PRIMARY KEY AUTOINCREMENT,
      nome  TEXT NOT NULL,
      preco REAL
    );
  `);
}


// Insere um produto novo
export async function inserirProduto(db, nome, preco) {
  await db.runAsync(
    'INSERT INTO produtos (nome, preco) VALUES (?, ?)',
    [nome, preco]
  );
}


// Busca todos os produtos
export async function buscarProdutos(db) {
  const rows = await db.getAllAsync('SELECT * FROM produtos');
  return rows;
}

