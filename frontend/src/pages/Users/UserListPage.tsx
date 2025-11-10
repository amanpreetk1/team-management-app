import { useEffect, useState } from 'react';
import axios from '../../api/axios';
import { User } from '../../types/user';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function UserListPage() {
  const currentuser = JSON.parse(localStorage.getItem('user') || 'null');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/users');
      setUsers(res.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load Users');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm('Are you sure you want to delete this User?');
    if (confirmed) {
      try {
        await axios.delete(`/users/${id}`);
        setUsers((prev) => prev.filter((u) => u.id !== id));
      } catch (err: any) {
        alert('Failed to delete user');
      }
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <div className="p-6">Loading users...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;
  if (users.length === 0) return <div className="p-6">No users yet. Start by creating one!</div>;

  return (
    <div className="page-container">
      <div className="page-header flex items-center justify-between mb-6">
      <div>
          <h1 className="page-title">All Users</h1>
          <p className="page-subtitle">Manage your Users</p>
        </div>
    
      </div>
      <hr></hr>
      <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Updated At</th>
              {currentuser?.role !== 'USER' && ( 
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              )}
              </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
          {users.map((user) => (
              <tr key={user.id} className="task-card">
                <td className="px-6 py-4 text-gray-600">{user.id}</td>
                <td className="task-title">{user.name}</td>
                <td className="px-6 py-4 text-gray-600">{user.email}</td>
                <td className="px-6 py-4 text-gray-600">{user.role}</td>
                <td className="px-6 py-4 text-gray-600">{user.createdAt}</td>
                <td className="px-6 py-4 text-gray-600">{user.updatedAt}</td>
                {currentuser?.role !== 'USER' && (  <td className="px-6 py-4">
                <div className="flex gap-3">

                  <Link to={`/users/edit/${user.id}`} className="link-edit">Edit</Link> 
                  <button onClick={() => handleDelete(user.id)} className="link-delete">Delete</button>
                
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
