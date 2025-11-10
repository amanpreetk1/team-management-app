import prisma from '../lib/prisma';
import bcrypt from 'bcryptjs';

const getAllUsers = async (user: { id: number; role: string }) => {
  if (user.role === 'ADMIN') {
    // Admin sees all users
    return prisma.user.findMany({
      select: { id: true, name: true, email: true, createdAt: true, updatedAt: true, role: true },
    });
  }

  if (user.role === 'TEAM_LEAD') {
    // Team lead sees all users except admins
    return prisma.user.findMany({
      where: {
        NOT: { role: 'ADMIN' },
      },
      select: { id: true, name: true, email: true, createdAt: true, updatedAt: true, role: true },
    });
  }

  // Regular user sees only themselves
  return prisma.user.findMany({
    where: { id: user.id },
    select: { id: true, name: true, email: true, createdAt: true, updatedAt: true, role: true },
  });
};


const getUserById = async (id: string, currentUser: { id: number; role: string }) => {
  const targetId = parseInt(id, 10);

  if (
    currentUser.role === 'ADMIN' ||
    (currentUser.role === 'TEAM_LEAD' && targetId !== currentUser.id)
  ) {
    // Admins and team leads can view any user except themselves
    return prisma.user.findUnique({
      where: { id: targetId },
      select: { id: true, name: true, email: true, role: true },
    });
  }

  if (currentUser.id === targetId) {
    // Regular users can view themselves
    return prisma.user.findUnique({
      where: { id: targetId },
      select: { id: true, name: true, email: true, role: true },
    });
  }

  throw new Error('Forbidden: Insufficient permissions');
};


const createUser = async (
  {
    name,
    email,
    password,
    role = 'USER', // default role
  }: {
    name: string;
    email: string;
    password: string;
    role?: 'USER' | 'TEAM_LEAD' | 'ADMIN';
  },
  currentUser: { id: number; role: string }
) => {
  // Role-based restrictions
  if (currentUser.role === 'USER') {
    throw new Error('Forbidden: Regular users cannot create accounts');
  }

  if (currentUser.role === 'TEAM_LEAD' && role !== 'USER') {
    throw new Error('Forbidden: Team leads can only create USER accounts');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  });

  return { id: user.id, name: user.name, email: user.email, role: user.role };
};


const updateUser = async (
  id: number,
  data: {
    name?: string;
    email?: string;
    password?: string;
    role?: 'USER' | 'TEAM_LEAD' | 'ADMIN';
  },
  currentUser: { id: number; role: string },
) => {
  // Only ADMINs or users updating themselves
  if (currentUser.role !== 'ADMIN' && currentUser.id !== id) {
    throw new Error('Forbidden: Insufficient permissions');
  }

  const updateData: any = {
    updatedAt: new Date(),
  };

  if (data.name) updateData.name = data.name;
  if (data.email) updateData.email = data.email;
  if (data.password) {
    updateData.passwordHash = await bcrypt.hash(data.password, 10);
  }
  if (currentUser.role === 'ADMIN' && data.role) {
    updateData.role = data.role;
  }

  return prisma.user.update({
    where: { id },
    data: updateData,
  });
};



const deleteUser = async (id: number, currentUser: { id: number; role: string }) => {
  if (currentUser.role !== 'ADMIN') {
    throw new Error('Forbidden: Only admins can delete users');
  }

  return prisma.user.delete({
    where: { id },
  });
};
export default { getAllUsers, getUserById, createUser, updateUser, deleteUser };