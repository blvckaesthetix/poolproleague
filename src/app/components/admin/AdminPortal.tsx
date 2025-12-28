import { useState } from "react";
import { AdminLayout } from "./AdminLayout";
import { AdminDashboard } from "./AdminDashboard";
import { AdminTournaments } from "./AdminTournaments";
import { AdminPlayers } from "./AdminPlayers";
import { AdminBrackets } from "./AdminBrackets";
import { AdminLeaderboard } from "./AdminLeaderboard";
import { AdminAnalytics } from "./AdminAnalytics";
import { AdminSettings } from "./AdminSettings";

interface AdminPortalProps {
  onExitAdmin?: () => void;
}

export function AdminPortal({ onExitAdmin }: AdminPortalProps) {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <AdminDashboard />;
      case "tournaments":
        return <AdminTournaments />;
      case "players":
        return <AdminPlayers />;
      case "brackets":
        return <AdminBrackets />;
      case "leaderboard":
        return <AdminLeaderboard />;
      case "analytics":
        return <AdminAnalytics />;
      case "settings":
        return <AdminSettings />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <AdminLayout activePage={activePage} onPageChange={setActivePage} onExitAdmin={onExitAdmin}>
      {renderPage()}
    </AdminLayout>
  );
}