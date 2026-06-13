import { createContext, useContext, useState, ReactNode } from "react";

export interface UploadedVideo {
  id: string;
  title: string;
  subject: string;
  thumbnail: string;
  uploadDate: string;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  username: string;
  grade: string;
  school: string;
  labsPosted: number;
  labsWatched: number;
  quizzesSolved: number;
  awardsEarned: number;
  points: number;
  uploadedVideos: UploadedVideo[];
  avatarUrl?: string;
}

interface AuthContextType {
  user: User | null;
  signIn: (userData: Omit<User, "id" | "labsPosted" | "labsWatched" | "quizzesSolved" | "awardsEarned" | "points">) => void;
  signOut: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Mock user with Uzbek name and uploaded video
  const mockUser: User = {
    id: "demo_user",
    email: "zarinalberuniy@gmail.com",
    fullName: "Karimova Zarina",
    username: "zarina_karimova",
    grade: "10th Grade",
    school: "Al-Beruniy International School",
    labsPosted: 1,
    labsWatched: 15,
    quizzesSolved: 8,
    awardsEarned: 3,
    points: 450,
    uploadedVideos: [
      {
        id: "volcano_experiment",
        title: "Pendulum Motion",
        subject: "physics",
        thumbnail: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNzJTIwZXhwZXJpbWVudHxlbnwxfHx8fDE3NjE0MjY0Nzh8MA&ixlib=rb-4.1.0&q=80&w=400&utm_source=figma&utm_medium=referral",
        uploadDate: "2025-10-20",
      },
    ],
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTQyNjQ3OHww&ixlib=rb-4.1.0&q=80&w=400",
  };

  const [user, setUser] = useState<User | null>(mockUser);

  const signIn = (userData: Omit<User, "id" | "labsPosted" | "labsWatched" | "quizzesSolved" | "awardsEarned" | "points" | "uploadedVideos">) => {
    const newUser: User = {
      ...userData,
      id: Math.random().toString(36).substring(7),
      labsPosted: 0,
      labsWatched: 0,
      quizzesSolved: 0,
      awardsEarned: 0,
      points: 0,
      uploadedVideos: [],
    };
    setUser(newUser);
  };

  const signOut = () => {
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
