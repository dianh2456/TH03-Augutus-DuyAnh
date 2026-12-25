import * as SQLite from 'expo-sqlite';
let db;
export async function initDb() {
  if (!db) db = await SQLite.openDatabaseAsync('th03.db');
  await db.execAsync(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
}
export function loadTasks() {
  return db.getAllAsync('SELECT * FROM tasks ORDER BY id DESC');
}
export function insertTask(title) {
  return db.runAsync('INSERT INTO tasks (title) VALUES (?)', title);
}
export function updateTask(id, title, completed) {
  return db.runAsync(
    'UPDATE tasks SET title=?, completed=? WHERE id=?',
    title,
    completed,
    id,
  );
}
export function deleteTask(id) {
  return db.runAsync('DELETE FROM tasks WHERE id=?', id);
}
