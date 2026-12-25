import * as SQLite from 'expo-sqlite';

let databasePromise;
let initialization;

function getDatabase() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync('augutus.db')
      .catch(error => {
        databasePromise = null;
        throw error;
      });
  }

  return databasePromise;
}

function normalizeTitle(title) {
  return String(title || '')
    .trim()
    .replace(/\s+/g, ' ')
    .normalize('NFC')
    .toLocaleLowerCase('vi-VN');
}

export function initDatabase() {
  if (!initialization) {
    initialization = initialize().catch(error => {
      initialization = null;
      throw error;
    });
  }

  return initialization;
}

async function initialize() {
  const db = await getDatabase();

  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      title_key TEXT NOT NULL UNIQUE,
      description TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL,
      priority TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0
        CHECK(completed IN (0, 1)),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  await db.withTransactionAsync(async () => {
    const seeded = await db.getFirstAsync(
      'SELECT value FROM settings WHERE key = ?',
      ['seeded']
    );

    if (!seeded) {
      const samples = [
        [
          'Hoàn thành bài TH03',
          'Xây dựng ứng dụng quản lý công việc với SQLite.',
          'Học tập',
          'Cao',
          0
        ],
        [
          'Ôn tập SQLite',
          'Ôn lại các câu lệnh INSERT, SELECT, UPDATE và DELETE.',
          'Học tập',
          'Cao',
          0
        ],
        [
          'Tập thể dục',
          'Đi bộ và rèn luyện sức khỏe 30 phút.',
          'Cá nhân',
          'Vừa',
          0
        ],
        [
          'Nộp bài TH02',
          'Kiểm tra GitHub và README.',
          'Học tập',
          'Vừa',
          1
        ],
        [
          'Đọc tài liệu lập trình',
          'Đọc tài liệu React Native.',
          'Cá nhân',
          'Thấp',
          1
        ],
      ];

      const now = new Date().toISOString();

      for (const item of samples) {
        await db.runAsync(
          `INSERT OR IGNORE INTO tasks
          (title, title_key, description, category, priority,
           completed, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            item[0],
            normalizeTitle(item[0]),
            item[1],
            item[2],
            item[3],
            item[4],
            now,
            now
          ]
        );
      }

      await db.runAsync(
        'INSERT INTO settings (key, value) VALUES (?, ?)',
        ['seeded', '1']
      );
    }
  });
}

export async function getTasks() {
  const db = await getDatabase();

  return db.getAllAsync(`
    SELECT * FROM tasks
    ORDER BY completed ASC,
      CASE priority
        WHEN 'Cao' THEN 1
        WHEN 'Vừa' THEN 2
        ELSE 3
      END,
      id DESC
  `);
}

function validateTask(task) {
  const title = String(task.title || '').trim();
  const description = String(task.description || '').trim();

  if (!title) {
    throw new Error('Vui lòng nhập tên công việc.');
  }

  if (title.length > 100) {
    throw new Error('Tên công việc không được vượt quá 100 ký tự.');
  }

  if (description.length > 1000) {
    throw new Error('Nội dung không được vượt quá 1000 ký tự.');
  }

  if (!['Học tập', 'Cá nhân', 'Công việc', 'Khác'].includes(task.category)) {
    throw new Error('Danh mục không hợp lệ.');
  }

  if (!['Cao', 'Vừa', 'Thấp'].includes(task.priority)) {
    throw new Error('Mức độ ưu tiên không hợp lệ.');
  }

  return {
    title,
    titleKey: normalizeTitle(title),
    description,
    category: task.category,
    priority: task.priority,
  };
}

function handleDatabaseError(error) {
  if (/UNIQUE constraint|SQLITE_CONSTRAINT_UNIQUE/i.test(error.message)) {
    throw new Error('Tên công việc đã tồn tại. Vui lòng nhập tên khác.');
  }

  throw error;
}

export async function addTask(task) {
  const data = validateTask(task);
  const db = await getDatabase();
  const now = new Date().toISOString();

  try {
    return await db.runAsync(
      `INSERT INTO tasks
       (title, title_key, description, category, priority,
        completed, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 0, ?, ?)`,
      [
        data.title,
        data.titleKey,
        data.description,
        data.category,
        data.priority,
        now,
        now
      ]
    );
  } catch (error) {
    handleDatabaseError(error);
  }
}

export async function updateTask(id, task) {
  const data = validateTask(task);
  const db = await getDatabase();

  try {
    const result = await db.runAsync(
      `UPDATE tasks
       SET title = ?, title_key = ?, description = ?,
           category = ?, priority = ?, updated_at = ?
       WHERE id = ?`,
      [
        data.title,
        data.titleKey,
        data.description,
        data.category,
        data.priority,
        new Date().toISOString(),
        id
      ]
    );

    if (!result.changes) {
      throw new Error('Không tìm thấy công việc.');
    }
  } catch (error) {
    handleDatabaseError(error);
  }
}

export async function deleteTask(id) {
  const db = await getDatabase();

  await db.runAsync(
    'DELETE FROM tasks WHERE id = ?',
    [id]
  );
}

export async function toggleTask(id) {
  const db = await getDatabase();

  await db.runAsync(
    `UPDATE tasks
     SET completed = CASE completed WHEN 0 THEN 1 ELSE 0 END,
         updated_at = ?
     WHERE id = ?`,
    [new Date().toISOString(), id]
  );
}

export async function getStatistics() {
  const db = await getDatabase();

  return db.getFirstAsync(`
    SELECT
      COUNT(*) AS total,
      COALESCE(SUM(completed), 0) AS completed,
      COUNT(*) - COALESCE(SUM(completed), 0) AS pending
    FROM tasks
  `);
}