import { useState, useEffect } from "react";
import { Trophy, Medal, Award, Crown } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface LeaderboardEntry {
  player: string;
  tournament: string;
  prize: string;
  date: string;
}

export function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const { PROJECT_ID, PUBLIC_ANON_KEY } = await import('../../../utils/supabase/info');
      const response = await fetch(
        `https://${PROJECT_ID}.supabase.co/functions/v1/make-server-69541524/leaderboard`,
        {
          headers: { Authorization: `Bearer ${PUBLIC_ANON_KEY}` }
        }
      );

      const data = await response.json();
      // Filter out known test/dummy entries so the Hall of Fame remains empty until real winners are recorded
      const filtered = (data || []).filter((entry: any) => {
        const combined = `${entry.player || ''} ${entry.tournament || ''} ${entry.prize || ''}`;
        return !/Test|CI Tester|Test Tourn|CI Tourn|R100/i.test(combined);
      });
      setLeaderboard(filtered);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Crown className="w-6 h-6 text-accent" />;
      case 1:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-amber-700" />;
      default:
        return <Award className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getRankBadge = (index: number) => {
    const badges = [
      { bg: "bg-gradient-to-r from-accent to-yellow-500", text: "1st Place" },
      { bg: "bg-gradient-to-r from-gray-300 to-gray-500", text: "2nd Place" },
      { bg: "bg-gradient-to-r from-amber-600 to-amber-800", text: "3rd Place" }
    ];
    
    if (index < 3) {
      return (
        <div className={`${badges[index].bg} text-white px-3 py-1 rounded-full text-xs`} style={{ fontWeight: 700 }}>
          {badges[index].text}
        </div>
      );
    }
    
    return (
      <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs" style={{ fontWeight: 600 }}>
        #{index + 1}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full mb-4">
          <Trophy className="w-5 h-5 text-accent" />
          <span className="text-sm text-accent" style={{ fontWeight: 600 }}>Hall of Fame</span>
        </div>
        <h2 className="text-3xl mb-3" style={{ fontWeight: 700 }}>Tournament Champions</h2>
        <p className="text-muted-foreground">
          Celebrating our legendary winners and their achievements
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading leaderboard...</p>
          </div>
        </div>
      ) : leaderboard.length > 0 ? (
        <div className="space-y-6">
          {/* Top 3 Podium */}
          {leaderboard.length >= 3 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* 2nd Place */}
              <Card className="hover:shadow-xl transition-all hover:-translate-y-1 duration-300 border-2 border-gray-300">
                <CardContent className="pt-6 text-center">
                  <div className="mb-4">
                    <Medal className="w-16 h-16 text-gray-400 mx-auto mb-3" />
                    <div className="bg-gradient-to-r from-gray-300 to-gray-500 text-white px-4 py-2 rounded-full inline-block" style={{ fontWeight: 700 }}>
                      2nd Place
                    </div>
                  </div>
                  <h3 className="text-xl mb-2" style={{ fontWeight: 700 }}>{leaderboard[1].player}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{leaderboard[1].tournament}</p>
                  <p className="text-lg text-primary mb-1" style={{ fontWeight: 700 }}>{leaderboard[1].prize}</p>
                  <p className="text-xs text-muted-foreground">{leaderboard[1].date}</p>
                </CardContent>
              </Card>

              {/* 1st Place */}
              <Card className="hover:shadow-2xl transition-all hover:-translate-y-2 duration-300 border-4 border-accent md:-mt-4 relative">
                <CardContent className="pt-6 text-center">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <Crown className="w-12 h-12 text-accent drop-shadow-lg" />
                  </div>
                  <div className="mb-4 mt-4">
                    <Trophy className="w-20 h-20 text-accent mx-auto mb-3" />
                    <div className="bg-gradient-to-r from-accent to-yellow-500 text-white px-4 py-2 rounded-full inline-block" style={{ fontWeight: 700 }}>
                      Champion
                    </div>
                  </div>
                  <h3 className="text-2xl mb-2" style={{ fontWeight: 700 }}>{leaderboard[0].player}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{leaderboard[0].tournament}</p>
                  <p className="text-xl text-primary mb-1" style={{ fontWeight: 700 }}>{leaderboard[0].prize}</p>
                  <p className="text-xs text-muted-foreground">{leaderboard[0].date}</p>
                </CardContent>
              </Card>

              {/* 3rd Place */}
              <Card className="hover:shadow-xl transition-all hover:-translate-y-1 duration-300 border-2 border-amber-700">
                <CardContent className="pt-6 text-center">
                  <div className="mb-4">
                    <Medal className="w-16 h-16 text-amber-700 mx-auto mb-3" />
                    <div className="bg-gradient-to-r from-amber-600 to-amber-800 text-white px-4 py-2 rounded-full inline-block" style={{ fontWeight: 700 }}>
                      3rd Place
                    </div>
                  </div>
                  <h3 className="text-xl mb-2" style={{ fontWeight: 700 }}>{leaderboard[2].player}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{leaderboard[2].tournament}</p>
                  <p className="text-lg text-primary mb-1" style={{ fontWeight: 700 }}>{leaderboard[2].prize}</p>
                  <p className="text-xs text-muted-foreground">{leaderboard[2].date}</p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Full Leaderboard Table */}
          <Card className="shadow-lg">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left px-6 py-4">Rank</th>
                      <th className="text-left px-6 py-4">Player</th>
                      <th className="text-left px-6 py-4">Tournament</th>
                      <th className="text-left px-6 py-4">Prize</th>
                      <th className="text-left px-6 py-4">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((entry, index) => (
                      <tr 
                        key={index} 
                        className={`border-t border-border transition-all ${
                          index < 3 ? 'bg-gradient-to-r from-primary/5 to-transparent' : 'hover:bg-muted/30'
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {getRankIcon(index)}
                            {getRankBadge(index)}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span style={{ fontWeight: index < 3 ? 700 : 600 }}>{entry.player}</span>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{entry.tournament}</td>
                        <td className="px-6 py-4">
                          <span className="text-primary" style={{ fontWeight: 700 }}>{entry.prize}</span>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{entry.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card className="shadow-lg">
          <CardContent className="py-20 text-center">
            <Trophy className="w-20 h-20 text-muted-foreground/30 mx-auto mb-6" />
            <h3 className="text-2xl mb-3 text-muted-foreground" style={{ fontWeight: 700 }}>No Winners Yet</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              The Hall of Fame is waiting for its first champion. Register for the upcoming tournament and 
              make history as our inaugural winner!
            </p>
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
              <Medal className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary" style={{ fontWeight: 600 }}>
                First tournament coming soon
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
