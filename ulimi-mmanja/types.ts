
export enum Language {
  ENGLISH = 'en',
  CHICHEWA = 'ny'
}

export enum FarmType {
  ANIMAL = 'animal',
  CROP = 'crop',
  MIXED = 'mixed'
}

export enum UserRole {
  FARMER = 'farmer',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  name: string;
  password?: string; 
  phoneNumber?: string; // Added phone number
  role: UserRole;
  location: string;
  avatar: string;
}

export interface FarmRecord {
  id: string;
  date: string;
  description: string;
  type: 'health' | 'sales' | 'inventory' | 'other';
  relatedItem?: string; // specific crop or animal (e.g. "Maize", "Pigs")
  amount?: number;
  notes?: string;
}

export interface Farm {
  id: string;
  ownerId: string;
  name: string;
  type: FarmType;
  subtype: string; // e.g., "Pigs", "Maize" or "Pigs, Maize"
  size: string; // e.g., "20 Head", "2 Acres"
  records: FarmRecord[];
  status?: string;
}

export interface DiagnosisResult {
  title: string;
  description: string;
  localSolution: string;
  professionalSolution: string;
  guidance: string;
}

export interface DiagnosisHistoryItem {
  id: string;
  userId: string;
  timestamp: number;
  mode: 'animal' | 'crop' | 'soil';
  result: DiagnosisResult;
}

export interface Translation {
  welcome: string;
  login: string;
  register: string;
  dashboard: string;
  myFarms: string;
  addFarm: string;
  aiDoctor: string;
  community: string;
  admin: string;
  logout: string;
  selectLanguage: string;
  analyze: string;
  uploadImage: string;
  loading: string;
  results: string;
  localRemedy: string;
  vetMedicine: string;
  soilAnalysis: string;
  animalHealth: string;
  cropHealth: string;
  createRecord: string;
  recordType: string;
  save: string;
  cancel: string;
  delete: string;
  details: string;
  
  // New keys
  organicFertilizer: string;
  chemicalFertilizer: string;
  suitableCrops: string;
  prevention: string;
  crop: string;
  animal: string;
  soil: string;
  
  // Feature keys
  studyHub: string;
  marketPrices: string;
  phoneNumber: string;
  location: string;
  price: string;
  market: string;
  unit: string;
  typeMessage: string;
  readMore: string;

  // Crop Rotation Keys
  cropRotation: string;
  planRotation: string;
  currentCrop: string;
  previousCrop: string;
  soilType: string;
  generatePlan: string;
  generating: string;
  rotationPlan: string;
  season: string;
  reason: string;
  benefit: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  isMe: boolean;
  timestamp: number;
}