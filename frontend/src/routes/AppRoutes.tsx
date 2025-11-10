// src/routes/AppRoutes.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/Auth/LoginPage';
import RegisterPage from '../pages/Auth/RegisterPage';

import TaskListPage from '../pages/Tasks/TaskListPage';
import TaskFormPage from '../pages/Tasks/TaskFormPage';
import TaskEditPage from '../pages/Tasks/TaskEditPage';

import UserListPage from '../pages/Users/UserListPage';
import UserEditPage from '../pages/Users/UserEditPage';
import UserFormPage from '../pages/Users/UserFormPage';

import DashboardLayout from '../layouts/DashboardLayout';

const AppRoutes = () => {
  const { token } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {token ? (
        <Route element={<DashboardLayout />}>
          <Route path="/users" element={<UserListPage />} />
          <Route path="/users/new" element={<UserFormPage />} />
          <Route path="/users/edit/:id" element={<UserEditPage />} />
          <Route path="/tasks" element={<TaskListPage />} />
          <Route path="/tasks/new" element={<TaskFormPage />} />
          <Route path="/tasks/edit/:id" element={<TaskEditPage />} />
        </Route>
      ) : (
        <Route path="*" element={<Navigate to="/" />} />
      )}
    </Routes>
  );
};

export default AppRoutes;
