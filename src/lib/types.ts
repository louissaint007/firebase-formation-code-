import type { ImagePlaceholder } from './placeholder-images';

export type User = {
  id: string;
  name: string;
  email: string;
  avatar: ImagePlaceholder;
  courses: string[]; // array of course IDs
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
  learningOutcomes: string[];
  thumbnail: ImagePlaceholder;
  modules: Module[];
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatar: ImagePlaceholder;
  quote: string;
};