import type { ImagePlaceholder } from './placeholder-images';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string; // Was avatar
  enrolledCourseIds: string[]; // was courses
  isBlocked?: boolean;
};

export type Resource = {
  name: string;
  url: string;
};

export type Lesson = {
  id: string;
  title: string;
  videoUrl: string;
  content: string;
  resources: Resource[];
};

export type Module = {
  id: string;
  title: string;
  lessons: Lesson[];
};

export type Course = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  targetAudience: string;
  learningOutcomes?: string[]; // Made optional
  thumbnail?: ImagePlaceholder; // Made optional
  modules: Module[];
  createdAt?: any; // To accommodate serverTimestamp
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatar: ImagePlaceholder;
  quote: string;
};
