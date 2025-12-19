import { User } from '../types';

export const users: User[] = [
  {
    id: '1',
    email: 'demo@example.com',
    password: 'demo123',
    name: 'Usuario Demo',
    address: 'Calle Demo 123, Ciudad Demo',
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2',
    email: 'test@example.com',
    password: 'test123',
    name: 'Usuario Test',
    address: 'Avenida Test 456, Ciudad Test',
    createdAt: new Date('2024-02-01')
  }
];

export const validateUser = (email: string, password: string): User | undefined => {
  return users.find(u => u.email === email && u.password === password);
};

export const createUser = (email: string, password: string, name: string, address: string): User => {
  const newUser: User = {
    id: Date.now().toString(),
    email,
    password,
    name,
    address,
    createdAt: new Date()
  };
  users.push(newUser);
  return newUser;
};

export const getUserByEmail = (email: string): User | undefined => {
  return users.find(u => u.email === email);
};