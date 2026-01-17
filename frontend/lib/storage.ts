
import { Role, Skill, ROLES, SKILLS } from './data';

// --- TYPES ---

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // In a real app, this would be hashed. Here we just store it (insecurely, but it's a mock).
  createdAt: string;
}

export interface SavedComparison {
  id: string;
  userId: string;
  roleId: string;
  skillIds: string[]; // Snapshot of skills at the time (or current skills if we want auto-update)
  percentageMatch: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserSkills {
  userId: string;
  skillIds: string[];
}

// --- STORAGE KEYS ---
const USERS_KEY = 'skillgap_users';
const CURRENT_USER_KEY = 'skillgap_current_user';
const USER_SKILLS_KEY = 'skillgap_user_skills';
const COMPARISONS_KEY = 'skillgap_comparisons';

// --- HELPER FUNCTIONS ---

const getFromStorage = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue;
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
};

const setToStorage = <T>(key: string, value: T): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
};

// --- AUTH SERVICE ---

export const AuthService = {
  register: (name: string, email: string, password: string): User => {
    const users = getFromStorage<User[]>(USERS_KEY, []);
    
    if (users.find(u => u.email === email)) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      passwordHash: password, // MOCK ONLY
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    setToStorage(USERS_KEY, users);
    setToStorage(CURRENT_USER_KEY, newUser); // Auto login
    return newUser;
  },

  login: (email: string, password: string): User => {
    const users = getFromStorage<User[]>(USERS_KEY, []);
    const user = users.find(u => u.email === email && u.passwordHash === password);
    
    if (!user) {
      throw new Error('Invalid credentials');
    }

    setToStorage(CURRENT_USER_KEY, user);
    return user;
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  },

  getCurrentUser: (): User | null => {
    return getFromStorage<User | null>(CURRENT_USER_KEY, null);
  },
  
  updateProfile: (userId: string, data: Partial<User>) => {
    const users = getFromStorage<User[]>(USERS_KEY, []);
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
      users[index] = { ...users[index], ...data };
      setToStorage(USERS_KEY, users);
      
      // Update current session if it's the same user
      const currentUser = getFromStorage<User | null>(CURRENT_USER_KEY, null);
      if (currentUser && currentUser.id === userId) {
        setToStorage(CURRENT_USER_KEY, users[index]);
      }
    }
  }
};

// --- SKILLS SERVICE ---

export const SkillsService = {
  getUserSkills: (userId: string): string[] => {
    const allUserSkills = getFromStorage<UserSkills[]>(USER_SKILLS_KEY, []);
    const entry = allUserSkills.find(us => us.userId === userId);
    return entry ? entry.skillIds : [];
  },

  updateUserSkills: (userId: string, skillIds: string[]) => {
    const allUserSkills = getFromStorage<UserSkills[]>(USER_SKILLS_KEY, []);
    const index = allUserSkills.findIndex(us => us.userId === userId);
    
    if (index !== -1) {
      allUserSkills[index].skillIds = skillIds;
    } else {
      allUserSkills.push({ userId, skillIds });
    }
    
    setToStorage(USER_SKILLS_KEY, allUserSkills);
    
    // Auto-update comparisons
    ComparisonService.recalculateAll(userId, skillIds);
  }
};

// --- COMPARISON SERVICE ---

export const ComparisonService = {
  saveComparison: (userId: string, roleId: string, currentSkillIds: string[]): SavedComparison => {
    const comparisons = getFromStorage<SavedComparison[]>(COMPARISONS_KEY, []);
    
    // Calculate match
    const role = ROLES.find(r => r.id === roleId);
    if (!role) throw new Error('Role not found');
    
    const matchCount = role.requiredSkillIds.filter(id => currentSkillIds.includes(id)).length;
    const percentage = Math.round((matchCount / role.requiredSkillIds.length) * 100);

    // Check if exists, update if so
    const existingIndex = comparisons.findIndex(c => c.userId === userId && c.roleId === roleId);
    
    if (existingIndex !== -1) {
      const updated = {
        ...comparisons[existingIndex],
        skillIds: currentSkillIds,
        percentageMatch: percentage,
        updatedAt: new Date().toISOString()
      };
      comparisons[existingIndex] = updated;
      setToStorage(COMPARISONS_KEY, comparisons);
      return updated;
    }

    const newComparison: SavedComparison = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      roleId,
      skillIds: currentSkillIds,
      percentageMatch: percentage,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    comparisons.push(newComparison);
    setToStorage(COMPARISONS_KEY, comparisons);
    return newComparison;
  },

  getUserComparisons: (userId: string): SavedComparison[] => {
    const comparisons = getFromStorage<SavedComparison[]>(COMPARISONS_KEY, []);
    return comparisons.filter(c => c.userId === userId).sort((a, b) => 
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  },

  getComparison: (comparisonId: string): SavedComparison | undefined => {
    const comparisons = getFromStorage<SavedComparison[]>(COMPARISONS_KEY, []);
    return comparisons.find(c => c.id === comparisonId);
  },

  deleteComparison: (comparisonId: string) => {
    const comparisons = getFromStorage<SavedComparison[]>(COMPARISONS_KEY, []);
    const filtered = comparisons.filter(c => c.id !== comparisonId);
    setToStorage(COMPARISONS_KEY, filtered);
  },

  recalculateAll: (userId: string, newSkillIds: string[]) => {
    const comparisons = getFromStorage<SavedComparison[]>(COMPARISONS_KEY, []);
    let changed = false;

    const updatedComparisons = comparisons.map(c => {
      if (c.userId !== userId) return c;

      const role = ROLES.find(r => r.id === c.roleId);
      if (!role) return c;

      const matchCount = role.requiredSkillIds.filter(id => newSkillIds.includes(id)).length;
      const percentage = Math.round((matchCount / role.requiredSkillIds.length) * 100);

      if (percentage !== c.percentageMatch || c.skillIds.length !== newSkillIds.length) {
        changed = true;
        return {
          ...c,
          skillIds: newSkillIds,
          percentageMatch: percentage,
          updatedAt: new Date().toISOString()
        };
      }
      return c;
    });

    if (changed) {
      setToStorage(COMPARISONS_KEY, updatedComparisons);
    }
  }
};

