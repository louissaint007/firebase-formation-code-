'use client';
import { ReactNode, use, useMemo } from 'react';
import { FirebaseProvider, initializeFirebase } from '.';

// This provider is intended to be used in a client component.
// It will initialize Firebase on the client and provide it to the rest of the app.
// It will only initialize Firebase once.
export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const firebaseApp = use(useMemo(async () => initializeFirebase(), []));
  return <FirebaseProvider {...firebaseApp}>{children}</FirebaseProvider>;
}
