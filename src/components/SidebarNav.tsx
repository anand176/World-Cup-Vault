import { Globe, MapPin, Music2, Settings, Trophy } from 'lucide-react';

interface SidebarNavProps {
  onHome: () => void;
}

export default function SidebarNav({ onHome }: SidebarNavProps) {
  return (
    <nav className="dash-sidebar sticky top-0 hidden h-screen flex-col items-center gap-2 py-6 lg:flex">
      <button
        onClick={onHome}
        className="dash-sidebar-icon"
        aria-label="Reset to latest tournament"
      >
        <Trophy size={18} />
      </button>
      <div className="my-2 h-px w-6 bg-white/10" />
      <button className="dash-sidebar-icon is-active" aria-label="Globe view">
        <Globe size={18} />
      </button>
      <button className="dash-sidebar-icon" aria-label="Host countries">
        <MapPin size={18} />
      </button>
      <button className="dash-sidebar-icon" aria-label="Songs">
        <Music2 size={18} />
      </button>
      <div className="mt-auto">
        <button className="dash-sidebar-icon" aria-label="Settings">
          <Settings size={18} />
        </button>
      </div>
    </nav>
  );
}
