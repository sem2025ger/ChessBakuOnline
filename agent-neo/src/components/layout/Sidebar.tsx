import React from 'react';
import { LayoutDashboard, BookOpen, MessageSquare, Terminal, RefreshCw } from 'lucide-react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Sidebar: React.FC = () => {
  const { resetDemo, isRunning } = useAgentNeoStore();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
    { icon: BookOpen, label: 'Knowledge Center', id: 'knowledge' },
    { icon: MessageSquare, label: 'Agent Chat', id: 'chat' },
    { icon: Terminal, label: 'Evidence Log', id: 'evidence' },
  ];

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col hidden lg:flex">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-primary-foreground italic">N</div>
          <span className="text-xl font-bold">NEO</span>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={cn(
                "flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                item.id === 'dashboard' ? "bg-primary/10 text-primary" : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-border">
        <button
          onClick={() => resetDemo()}
          disabled={isRunning}
          className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-secondary hover:bg-slate-800 disabled:opacity-50 text-sm font-semibold rounded-lg transition-colors border border-border"
        >
          <RefreshCw className={cn("w-4 h-4", isRunning && "animate-spin")} />
          Reset System
        </button>
      </div>
    </aside>
  );
};
