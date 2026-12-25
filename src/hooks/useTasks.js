import { useState, useEffect, useCallback } from 'react';

import {
  initDatabase,
  getTasks,
  getStatistics,
  addTask,
  updateTask,
  deleteTask,
  toggleTask,
} from '../database/database';

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    const [list, statistics] = await Promise.all([
      getTasks(),
      getStatistics(),
    ]);

    setTasks(list);
    setStats(statistics);
  }, []);

  const initialize = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      await initDatabase();
      await refresh();
    } catch (err) {
      setError(err.message || 'Không thể mở cơ sở dữ liệu.');
    } finally {
      setLoading(false);
    }
  }, [refresh]);

  useEffect(() => {
    initialize();
  }, [initialize]);

  async function save(task, id) {
    if (id != null) {
      await updateTask(id, task);
    } else {
      await addTask(task);
    }

    await refresh();
  }

  async function remove(id) {
    await deleteTask(id);
    await refresh();
  }

  async function toggle(id) {
    await toggleTask(id);
    await refresh();
  }

  return {
    tasks,
    stats,
    loading,
    error,
    initialize,
    refresh,
    save,
    remove,
    toggle,
  };
}