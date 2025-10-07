'use client';

import { Button } from '@/components/ui/button';
import ChangeMode from '@/components/change-mode';
export default function Home() {
  return (
    <main className="flex justify-center items-center">
      <div className="flex items-center space-x-8 min-h-screen">
        <h1>My Application</h1>
        <ChangeMode />
      </div>
    </main>
  );
}
