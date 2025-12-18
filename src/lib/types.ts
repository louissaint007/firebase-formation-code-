
import type { ImagePlaceholder } from './placeholder-images';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string; 
  enrolledCourseIds: string[];
  isBlocked?: boolean;
};

export type Resource = {
  name: string;
  url: string;
  type: 'link' | 'file';
};

export type Lesson = {
  title: string;
  videoUrl?: string; // made optional
  content?: string; // made optional
  resources?: Resource[]; // made optional
};

export type Module = {
  title: string;
  lessons: Lesson[];
};

export type Course = {
  id:string;
  title: string;
  description: string;
  longDescription: string;
  targetAudience: string;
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
