import { useEffect, useState } from 'react';
import axios from '../../api/axios';
import { Task } from '../../types/task';
import { Link } from 'react-router-dom';

export default function TaskListPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentuser = JSON.parse(localStorage.getItem('user') || 'null');
  const fetchTasks = async () => {
    try {
      const res = await axios.get('/tasks');
      setTasks(res.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm('Are you sure you want to delete this task?');
    if (confirmed) {
      try {
        await axios.delete(`/tasks/${id}`);
        setTasks((prev) => prev.filter((task) => task.id !== id));
      } catch (err: any) {
        alert('Failed to delete task');
      }
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) return <div className="p-6">Loading tasks...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;
  if (tasks.length === 0) return <div className="p-6">No tasks yet. Start by creating one!</div>;

  return (
    <div className="page-container">
      <div className="page-header flex items-center justify-between mb-6">
      <div>
        <h1 className="page-title">Your Tasks</h1>
        <p className="page-subtitle">Manage your tasks and stay organized</p>
      </div>
      
    </div>
    <hr></hr>
      <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
              {currentuser?.role !== 'USER' && ( 
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {tasks.map((task) => (
              <tr key={task.id} className="task-card">
                <td className="task-title">{task.title}</td>
                <td className="px-6 py-4 text-gray-600">{task.description || '—'}</td>
                <td className="px-6 py-4 capitalize text-gray-700">{task.status.replace('_', ' ')}</td>
                <td className="px-6 py-4 text-gray-700">{task.assignedTo?.name || 'Unassigned'}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{new Date(task.createdAt).toLocaleString()}</td>
                {currentuser?.role !== 'USER' && ( 
                <td className="px-6 py-4">
                  <div className="flex gap-3">
                    <Link to={`/tasks/edit/${task.id}`} className="link-edit">Edit</Link>
                    <button onClick={() => handleDelete(task.id)} className="link-delete">Delete</button>
                  </div>
                </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

  );
}
