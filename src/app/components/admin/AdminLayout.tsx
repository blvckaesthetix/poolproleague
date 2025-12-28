import { ReactNode } from "react";
import { 
  LayoutDashboard, 
  Trophy, 
  Users, 
  Grid3x3, 
  Medal, 
  BarChart3, 
  Settings,
  ArrowLeft
} from "lucide-react";
import { Button } from "../ui/button";

interface AdminLayoutProps {
  children: ReactNode;
  activePage: string;
  onPageChange: (page: string) => void;
  onExitAdmin?: () => void;
}

export function AdminLayout({ children, activePage, onPageChange, onExitAdmin }: AdminLayoutProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "tournaments", label: "Tournaments", icon: Trophy },
    { id: "players", label: "Players", icon: Users },
    { id: "brackets", label: "Brackets", icon: Grid3x3 },
    { id: "leaderboard", label: "Leaderboard", icon: Medal },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-border fixed h-full overflow-y-auto shadow-sm">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-md">
              <Trophy className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-lg" style={{ fontWeight: 700, color: '#50C878' }}>
                Admin Panel
              </h2>
              <p className="text-xs text-muted-foreground">PoolProLeague</p>
            </div>
          </div>
          {onExitAdmin && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onExitAdmin}
              className="w-full mt-4 hover:bg-primary hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Public Site
            </Button>
          )}
        </div>

        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-primary text-white shadow-md'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span style={{ fontWeight: isActive ? 700 : 500 }}>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}