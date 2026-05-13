export interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  role: "student" | "admin";
  experienceLevel?: "beginner" | "intermediate" | "advanced";
  interests: string[];
  weaknesses: string[];
  careers: string[];
  createdAt: string;
}

export interface Career {
  _id: string;

  name: string;

  description: string;

  icon?: string;

  eligibleStreams?: string[];

  minimumMarks?: number;

  requiredSubjects?: string[];

  entranceExams?: string[];

  budgetRange?: "Low" | "Medium" | "High";

  stateQuotas?: string[];

  reservationCategories?: string[];

  streamSwitchAllowed?: boolean;

  alternativeStreams?: string[];

  universityRules?: {
    university: string;
    rule: string;
  }[];
}

export interface Interest {
  _id: string;
  name: string;
  category: string;
}

export interface Weakness {
  _id: string;
  name: string;
  category: string;
}

export interface Milestone {
  _id: string;
  title: string;
  description: string;
  tasks: string[];
  resources: string[];
  deadline?: string;
  order: number;
  completed: boolean;
  evidence?: string[];
}

export interface Roadmap {
  _id: string;
  title: string;
  description: string;
  careers: Career[];      // ✅ now objects
  interests: Interest[];
  weaknesses: Weakness[];
  difficulty: "beginner" | "intermediate" | "advanced";
  milestones: Milestone[];
  createdBy: User | string; // ✅ sometimes just id, sometimes populated object
  isCustom: boolean;
  progress?: number;
  endorsements: number;
  createdAt: string;
}

export interface Goal {
  _id: string;
  userId: string;
  career: string;
  interests: string[];
  weaknesses: string[];
  experienceLevel: string;
  recommendedRoadmaps: string[];
  createdAt: string;
}

export interface CommunityPost {
  _id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  type: "achievement" | "progress" | "skill";
  content: string;
  roadmapTitle?: string;
  milestoneTitle?: string;
  likes: number;
  comments: Comment[];
  createdAt: string;
}

export interface Comment {
  _id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: string;
}

export interface Endorsement {
  _id: string;
  fromUserId: string;
  toUserId: string;
  roadmapId: string;
  milestoneId: string;
  message?: string;
  createdAt: string;
}
