'use client';

import { useTheme } from 'next-themes';

import { Moon, Sun } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

export default function ChangeMode() {
  const { theme, setTheme } = useTheme();
  return (
    <>
      <div className="flex items-center space-x-2">
        <Sun className="h-4 w-4" />
        <Switch
          checked={theme === 'dark'}
          onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
        />
        <Moon className="h-4 w-4" />
      </div>
    </>
  );
}
