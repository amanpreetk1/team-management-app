import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTaskById, updateTask } from '../../api/tasks';
import { getUsers } from '../../api/users'; // Add this import

export default function TaskEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // State variables
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [assignedToId, setAssignedToId] = useState('');
  const [users, setUsers] = useState([]); // Add users state
  const [loading, setLoading] = useState(true);

  // Fetch task and users
  useEffect(() => {
    const fetchTaskAndUsers = async () => {
      try {
        const [task, userList] = await Promise.all([
          getTaskById(Number(id)),
          getUsers()
        ]);
        setTitle(task.title);
        setDescription(task.description);
        setStatus(task.status);
        setAssignedToId(String(task.assignedToId ?? ''));
        setUsers(userList);
      } catch (err: any) {
        alert(err.response?.data?.error || 'Failed to load task or users');
      } finally {
        setLoading(false);
      }
    };

    fetchTaskAndUsers();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateTask(Number(id), {
        title,
        description,
        status,
        assignedToId: assignedToId ? Number(assignedToId) : null,
      });
      navigate('/tasks');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update task');
    }
  };

  if (loading) return <div className="p-6">Loading task...</div>;

  return (
    <div className="page-container">
      <div className="card">
        <h2 className="page-title">Edit Task</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              required
              className="form-input"
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              rows={4}
              className="form-input"
            />
          </div>

          {/* Status */}
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="form-input"
            >
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Assigned To */}
          <div className="form-group">
            <label htmlFor="assignedTo">Assign To</label>
            <select
              id="assignedTo"
              value={assignedToId}
              onChange={(e) => setAssignedToId(e.target.value)}
              className="form-input"
            >
              <option value="">Select a user</option>
              {users.map((user: any) => (
                <option key={user.id} value={String(user.id)}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <button type="submit" className="form-button">
            Update Task
          </button>
        </form>
      </div>
    </div>
  );
}
