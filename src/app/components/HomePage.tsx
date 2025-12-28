import { useState, useEffect } from "react";
import { Calendar, Trophy, Medal, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface Tournament {
  id: string;
  name: string;
  date: string;
  entryFee: string;
  status: string;
  maxPlayers: number;
}

interface LeaderboardEntry {
  player: string;
  tournament: string;
  prize: string;
  date: string;
}

export function HomePage() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // Seeded fallback for Season 1 (shows when no tournaments are returned from the backend)
  const seedTournament: Tournament = {
    id: "PPL-001",
    name: "Season 1",
    date: "Jan 1–2, 2026",
    entryFee: "R300",
    status: "upcoming",
    maxPlayers: 32
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { PROJECT_ID, PUBLIC_ANON_KEY } = await import('../../../utils/supabase/info');
      
      const [tournamentsRes, leaderboardRes] = await Promise.all([
        fetch(`https://${PROJECT_ID}.supabase.co/functions/v1/make-server-69541524/tournaments`, {
          headers: { Authorization: `Bearer ${PUBLIC_ANON_KEY}` }
        }),
        fetch(`https://${PROJECT_ID}.supabase.co/functions/v1/make-server-69541524/leaderboard`, {
          headers: { Authorization: `Bearer ${PUBLIC_ANON_KEY}` }
        })
      ]);

      const tournamentsData = await tournamentsRes.json();
      const leaderboardData = await leaderboardRes.json();

      // Normalize placeholder tournament names and entry fees for frontend display
      const normalizedTournaments = (tournamentsData || []).map((t: any) => {
        if (t.id === 'upcoming-1' || t.name === 'Spring Championship 2025') {
          return { ...t, name: 'Season 2 - Table Kings Championships', entryFee: 'R300' };
        }
        return t;
      });

      setTournaments(normalizedTournaments);

      // Keep the Hall of Fame preview empty on the homepage until real winners are recorded.
      // This prevents showing placeholder/test winners.
      setLeaderboard([]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-white to-accent/10 rounded-2xl p-8 sm:p-12 lg:p-16 overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground" style={{ fontWeight: 600 }}>Table Kings Championship</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6" style={{ fontWeight: 700, lineHeight: 1.2 }}>
            Season 1 — Jan 1–2, 2026<br />
            <span className="text-primary">Ga-Mmalebati, Segoreng, Mentz · First game 1:00 PM (Day 1)</span>
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-xl">
            Our inaugural tournament. 16 teams (1–2 players per team). Entry fee R300 per team. First place R2000, second place R1000.
          </p>
          
          <Button 
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'register' }))}
            className="bg-primary text-white hover:bg-primary/90"
            size="lg"
          >
            <Users className="w-5 h-5 mr-2" />
            Register Now
          </Button>
          <div className="mt-3 text-sm text-green-700" style={{ fontWeight: 700 }}>Registration is open — Season 1 (PPL-001)</div>
        </div>
      </section>

      {/* Upcoming Tournaments */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="w-6 h-6 text-primary" />
          <h3 className="text-2xl" style={{ fontWeight: 700 }}>Upcoming Tournaments</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="h-6 bg-muted rounded animate-pulse"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="h-4 bg-muted rounded animate-pulse"></div>
                    <div className="h-4 bg-muted rounded w-2/3 animate-pulse"></div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : tournaments.length > 0 ? (
            tournaments.map((tournament) => (
              <Card 
                key={tournament.id} 
                className="hover:shadow-lg transition-all hover:-translate-y-1 duration-300 border-2 hover:border-primary/50"
              >
                <CardHeader>
                  <CardTitle className="flex items-start justify-between">
                    <span>{tournament.name}</span>
                    <Trophy className="w-5 h-5 text-accent flex-shrink-0" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{tournament.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>Max {tournament.maxPlayers} players</span>
                  </div>
                  <div className="pt-3 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Entry Fee</span>
                      <span className="text-lg text-primary" style={{ fontWeight: 700 }}>{tournament.entryFee}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            // Show seeded Season 1 tournament as a feature
            <Card className="col-span-full">
              <CardHeader>
                <CardTitle className="flex items-start justify-between">
                  <span>{seedTournament.name} — {seedTournament.date}</span>
                  <Trophy className="w-5 h-5 text-accent flex-shrink-0" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 py-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Ga-Mmalebati, Segoreng, Mentz · First game 1:00 PM</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>Max {seedTournament.maxPlayers} players</span>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Entry Fee</span>
                    <span className="text-lg text-primary" style={{ fontWeight: 700 }}>R300</span>
                  </div>
                  <div className="mt-3 text-sm text-muted-foreground">
                    <p><strong>Prizes:</strong> 1st R2000 · 2nd R1000</p>
                    <p><strong>Format:</strong> Single Elimination · Teams of 2 (individuals can register as a team of 2)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Medal className="w-6 h-6 text-accent" />
          <h3 className="text-2xl" style={{ fontWeight: 700 }}>Hall of Fame Preview</h3>
        </div>
        
        <Card className="shadow-lg">
          <CardContent className="p-0">
            {leaderboard.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left px-6 py-4">Player</th>
                      <th className="text-left px-6 py-4">Tournament</th>
                      <th className="text-left px-6 py-4">Prize</th>
                      <th className="text-left px-6 py-4">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.slice(0, 5).map((entry, index) => (
                      <tr key={index} className="border-t border-border hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {index === 0 && <Medal className="w-5 h-5 text-accent" />}
                            <span style={{ fontWeight: index === 0 ? 700 : 500 }}>{entry.player}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{entry.tournament}</td>
                        <td className="px-6 py-4 text-primary" style={{ fontWeight: 700 }}>{entry.prize}</td>
                        <td className="px-6 py-4 text-muted-foreground">{entry.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-16 text-center">
                <Medal className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-muted-foreground text-lg mb-2">No winners yet</p>
                <p className="text-sm text-muted-foreground">Top players and Hall of Fame coming soon</p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
