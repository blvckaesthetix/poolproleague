import { useState, useEffect } from "react";
import { TrendingUp, Users, Trophy, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalTournaments: 0,
    activePlayers: 0,
    upcomingMatches: 0,
    revenue: 0
  });

  // In production, fetch stats from backend; currently show empty placeholders until data exists
  useEffect(() => {
    // Intentionally left blank — stats will be fetched when backend is wired and data exists
  }, []);

  const statCards = [
    {
      title: "Total Tournaments",
      value: stats.totalTournaments,
      icon: Trophy,
      color: "text-primary",
      bgColor: "bg-primary/10",
      trend: "+12%"
    },
    {
      title: "Active Players",
      value: stats.activePlayers,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      trend: "+23%"
    },
    {
      title: "Upcoming Matches",
      value: stats.upcomingMatches,
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      trend: "Live"
    },
    {
      title: "Total Revenue",
      value: `R${stats.revenue.toLocaleString()}`,
      icon: DollarSign,
      color: "text-accent",
      bgColor: "bg-accent/10",
      trend: "+18%"
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2" style={{ fontWeight: 700 }}>Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your tournaments.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={stat.title}
              className="hover:shadow-lg transition-all hover:-translate-y-1 duration-300 border-2 hover:border-primary/50"
            >
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full bg-green-50 text-green-700`} style={{ fontWeight: 600 }}>
                    {stat.trend}
                  </span>
                </div>
                <h3 className="text-sm text-muted-foreground mb-1">{stat.title}</h3>
                <p className="text-2xl" style={{ fontWeight: 700 }}>{stat.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Recent Registrations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="py-8 text-center">
              <p className="text-muted-foreground">No recent registrations</p>
              <p className="text-sm text-muted-foreground">New registrations will appear here once players sign up</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Upcoming Tournaments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="py-8 text-center">
              <p className="text-muted-foreground">No upcoming tournaments</p>
              <p className="text-sm text-muted-foreground">Create a tournament to see it listed here</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
