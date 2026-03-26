import { User, Farm, ChatMessage, DiagnosisHistoryItem } from '../types';
import { MOCK_USERS, MOCK_FARMS } from '../constants';

const USERS_KEY = 'ulimi_users_db_v1';
const FARMS_KEY = 'ulimi_farms_db_v1';
const SESSION_KEY = 'ulimi_session_v1';
const CHAT_KEY = 'ulimi_chat_db_v1';
const DIAGNOSIS_KEY = 'ulimi_diagnosis_db_v1';

// Simulate network delay (latency) to feel like a real backend
const NETWORK_DELAY = 500; // ms

const simulateNetwork = async (ms: number = NETWORK_DELAY) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Initialize "Database" with Mocks if empty
const initDB = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(MOCK_USERS));
  }
  if (!localStorage.getItem(FARMS_KEY)) {
    localStorage.setItem(FARMS_KEY, JSON.stringify(MOCK_FARMS));
  }
  if (!localStorage.getItem(CHAT_KEY)) {
    const initialMessages: ChatMessage[] = [
      {
        id: 'init-1',
        sender: 'System',
        text: 'Welcome to the farmers community chat! / Takulandirani ku bwalo la alimi!',
        isMe: false,
        timestamp: Date.now()
      }
    ];
    localStorage.setItem(CHAT_KEY, JSON.stringify(initialMessages));
  }
};

export const backend = {
  // --- Authentication ---
  
  getSession: async (): Promise<User | null> => {
    initDB();
    await simulateNetwork(200); // Faster check for session
    const sessionStr = localStorage.getItem(SESSION_KEY);
    return sessionStr ? JSON.parse(sessionStr) : null;
  },

  login: async (name: string, password: string): Promise<User> => {
    initDB();
    await simulateNetwork();
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    
    // Case insensitive login for name
    const user = users.find(u => u.name.toLowerCase().trim() === name.toLowerCase().trim());
    
    if (!user) throw new Error('User not found / Dzina silinapezeke');
    if (user.password !== password) throw new Error('Invalid password / Mawu achinsinsi olakwika');
    
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  },

  register: async (user: User): Promise<User> => {
    initDB();
    await simulateNetwork();
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    
    if (users.find(u => u.name.toLowerCase() === user.name.toLowerCase())) {
      throw new Error('User already exists / Dzinari lilipo kale');
    }
    
    // Check if phone number is already taken
    if (user.phoneNumber && users.find(u => u.phoneNumber === user.phoneNumber)) {
        throw new Error('Phone number already registered / Nambala ya foni iyi inalembetsedwa kale');
    }
    
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  },

  logout: async () => {
    await simulateNetwork(200);
    localStorage.removeItem(SESSION_KEY);
  },

  // --- User Management (Admin) ---

  getUsers: async (): Promise<User[]> => {
    initDB();
    await simulateNetwork();
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  },

  updateUser: async (updatedUser: User): Promise<User> => {
    await simulateNetwork();
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const index = users.findIndex(u => u.id === updatedUser.id);
    
    if (index === -1) throw new Error('User not found');

    // Check for duplicate phone number (excluding self)
    if (updatedUser.phoneNumber && users.some(u => u.phoneNumber === updatedUser.phoneNumber && u.id !== updatedUser.id)) {
        throw new Error('Phone number already assigned to another user');
    }
    
    users[index] = updatedUser;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Update session if we are updating the currently logged in user
    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || '{}');
    if (session.id === updatedUser.id) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
    }

    return updatedUser;
  },

  deleteUser: async (userId: string): Promise<void> => {
    await simulateNetwork();
    let users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    users = users.filter(u => u.id !== userId);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Cascade delete user's farms
    let farms: Farm[] = JSON.parse(localStorage.getItem(FARMS_KEY) || '[]');
    farms = farms.filter(f => f.ownerId !== userId);
    localStorage.setItem(FARMS_KEY, JSON.stringify(farms));

    // Cascade delete user's diagnosis history
    let diagnoses: DiagnosisHistoryItem[] = JSON.parse(localStorage.getItem(DIAGNOSIS_KEY) || '[]');
    diagnoses = diagnoses.filter(d => d.userId !== userId);
    localStorage.setItem(DIAGNOSIS_KEY, JSON.stringify(diagnoses));
  },

  // --- Farm Management ---

  getFarms: async (userId?: string): Promise<Farm[]> => {
    initDB();
    await simulateNetwork(300); 
    const allFarms: Farm[] = JSON.parse(localStorage.getItem(FARMS_KEY) || '[]');
    if (userId) {
        return allFarms.filter(f => f.ownerId === userId);
    }
    return allFarms;
  },

  addFarm: async (farm: Farm): Promise<Farm> => {
    await simulateNetwork();
    const farms: Farm[] = JSON.parse(localStorage.getItem(FARMS_KEY) || '[]');
    farms.push(farm);
    localStorage.setItem(FARMS_KEY, JSON.stringify(farms));
    return farm;
  },

  updateFarm: async (updatedFarm: Farm): Promise<Farm> => {
    await simulateNetwork();
    const farms: Farm[] = JSON.parse(localStorage.getItem(FARMS_KEY) || '[]');
    const index = farms.findIndex(f => f.id === updatedFarm.id);
    
    if (index !== -1) {
      farms[index] = updatedFarm;
      localStorage.setItem(FARMS_KEY, JSON.stringify(farms));
    }
    return updatedFarm;
  },

  deleteFarm: async (farmId: string): Promise<void> => {
    await simulateNetwork();
    let farms: Farm[] = JSON.parse(localStorage.getItem(FARMS_KEY) || '[]');
    farms = farms.filter(f => f.id !== farmId);
    localStorage.setItem(FARMS_KEY, JSON.stringify(farms));
  },

  // --- Chat Management ---
  
  getChatMessages: async (): Promise<ChatMessage[]> => {
    initDB();
    // Shorter delay for chat to feel responsive but still async
    await simulateNetwork(100); 
    return JSON.parse(localStorage.getItem(CHAT_KEY) || '[]');
  },

  addChatMessage: async (message: ChatMessage): Promise<ChatMessage> => {
    // No artificial delay for sending to make UI snappy, or very short
    await simulateNetwork(50);
    const messages: ChatMessage[] = JSON.parse(localStorage.getItem(CHAT_KEY) || '[]');
    // Keep only last 50 messages to save space
    if (messages.length > 50) messages.shift();
    messages.push(message);
    localStorage.setItem(CHAT_KEY, JSON.stringify(messages));
    return message;
  },

  // --- Diagnosis History Management ---

  saveDiagnosis: async (diagnosis: DiagnosisHistoryItem): Promise<void> => {
    initDB();
    await simulateNetwork();
    const history: DiagnosisHistoryItem[] = JSON.parse(localStorage.getItem(DIAGNOSIS_KEY) || '[]');
    history.unshift(diagnosis); // Add to top
    localStorage.setItem(DIAGNOSIS_KEY, JSON.stringify(history));
  },

  getDiagnoses: async (userId: string): Promise<DiagnosisHistoryItem[]> => {
    initDB();
    await simulateNetwork();
    const history: DiagnosisHistoryItem[] = JSON.parse(localStorage.getItem(DIAGNOSIS_KEY) || '[]');
    return history.filter(item => item.userId === userId);
  },

  deleteDiagnosis: async (id: string): Promise<void> => {
    await simulateNetwork();
    let history: DiagnosisHistoryItem[] = JSON.parse(localStorage.getItem(DIAGNOSIS_KEY) || '[]');
    history = history.filter(item => item.id !== id);
    localStorage.setItem(DIAGNOSIS_KEY, JSON.stringify(history));
  }
};