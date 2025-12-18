import { PlaceHolderImages } from './placeholder-images';
import type { Course, Testimonial, User } from './types';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    throw new Error(`Placeholder image with id "${id}" not found.`);
  }
  return image;
};

// Static courses have been removed and will be fetched from Firestore.
export const courses: Course[] = [];

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Jean-Marc Toussaint',
    role: 'Étudiant en reconversion',
    avatar: findImage('avatar-1'),
    quote: 'La formation est très claire et bien structurée. J\'ai pu apprendre à mon rythme et le formateur est toujours disponible pour répondre aux questions. Je me sens enfin prêt à postuler pour mon premier emploi de développeur !',
  },
  {
    id: 'testimonial-2',
    name: 'Stéphanie Dubois',
    role: 'Entrepreneure',
    avatar: findImage('avatar-2'),
    quote: 'Grâce à Lakou Online, j\'ai compris comment fonctionne le marketing digital. J\'ai appliqué les conseils à ma petite entreprise et j\'ai vu mes ventes augmenter en quelques semaines. C\'est incroyable !',
  },
  {
    id: 'testimonial-3',
    name: 'David Pierre',
    role: 'Artiste amateur',
    avatar: findImage('avatar-3'),
    quote: 'Je ne pensais pas pouvoir créer des visuels aussi professionnels. Ce cours de design m\'a ouvert les yeux et m\'a donné confiance en mes capacités créatives. Un grand merci !',
  },
];

// Static users have been removed and will be fetched from Firestore.
export const users: User[] = [];
