import fs from 'fs';
import path from 'path';

export type User = {
  id: string;
  email: string;
  password: string; // NOTE: Storing plaintext passwords. Not secure! For prototype only.
  name: string;
  phone: string;
};

const usersFilePath = path.join(process.cwd(), 'src', 'lib', 'users.json');

// Helper to ensure the directory and file exist
function initializeUsersFile() {
    const dir = path.dirname(usersFilePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(usersFilePath)) {
        fs.writeFileSync(usersFilePath, '[]', 'utf8');
    }
}

// Read users from users.json
function readUsers(): User[] {
    initializeUsersFile();
    try {
        const fileData = fs.readFileSync(usersFilePath, 'utf8');
        // Handle empty file case
        if (fileData.trim() === '') {
            return [];
        }
        return JSON.parse(fileData);
    } catch (error) {
        console.error('Error reading or parsing users.json:', error);
        // If file is corrupt, overwrite with empty array to prevent future errors
        fs.writeFileSync(usersFilePath, '[]', 'utf8');
        return [];
    }
}

// Write users to users.json
function writeUsers(users: User[]) {
    initializeUsersFile();
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf8');
}

export const findUserByEmail = (email: string): User | undefined => {
  const users = readUsers();
  return users.find(user => user.email.toLowerCase() === email.toLowerCase());
};

export const addUser = (userData: Omit<User, 'id'>): User => {
  const users = readUsers();
  if (findUserByEmail(userData.email)) {
    throw new Error('User with this email already exists.');
  }
  const newUser: User = {
    ...userData,
    id: crypto.randomUUID(),
  };
  const updatedUsers = [...users, newUser];
  writeUsers(updatedUsers);
  return newUser;
};
