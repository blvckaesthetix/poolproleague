import { useState, useEffect } from "react";
import { Trophy } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface Match {
  id: string;
  round: number;
  player1: string;
  player2: string;
  player1Score: number | null;
  player2Score: number | null;
  winner: string | null;
  completed: boolean;
}

export function BracketPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBracket();
  }, []);

  const fetchBracket = async () => {
    try {
      const { PROJECT_ID, PUBLIC_ANON_KEY } = await import('../../../utils/supabase/info');
      const response = await fetch(
        `https://${PROJECT_ID}.supabase.co/functions/v1/make-server-69541524/bracket/upcoming-1`,
        {
          headers: { Authorization: `Bearer ${PUBLIC_ANON_KEY}` }
        }
      );

      const data = await response.json();
      setMatches(data);
    } catch (error) {
      console.error("Error fetching bracket:", error);
    } finally {
      setLoading(false);
    }
  };

  const getMatchesByRound = (round: number) => {
    return matches.filter(m => m.round === round);
  };

  const formatTeam = (name: string | null) => {
    if (!name) return 'TBD';
    // Hide placeholder Player 1..32 entries and show a neutral team placeholder
    if (/Player\s*\d+/i.test(name)) return 'Team TBD';
    return name;
  };

  const MatchCard = ({ match, isGrandFinal = false }: { match: Match; isGrandFinal?: boolean }) => {
    const cardClasses = isGrandFinal
      ? "bg-primary text-white border-accent border-4 shadow-2xl hover:shadow-accent/50"
      : "bg-white hover:shadow-lg border-2 hover:border-primary/50";

    // Pre-format teams and detect placeholder-only matches so UI can show 'No match yet'
    const p1 = formatTeam(match.player1);
    const p2 = formatTeam(match.player2);
    const isPlaceholderMatch = p1 === 'Team TBD' && p2 === 'Team TBD';

    return (
      <Card className={`transition-all duration-300 ${cardClasses}`}>
        <CardContent className="p-4">
          {isGrandFinal && (
            <div className="flex items-center justify-center gap-2 mb-3 pb-3 border-b border-white/20">
              <Trophy className="w-5 h-5 text-accent" />
              <span className="text-sm" style={{ fontWeight: 700, color: '#FFD700' }}>GRAND FINAL</span>
            </div>
          )}
          
          <div className="space-y-2">
            <div className={`flex items-center justify-between p-3 rounded-lg transition-all ${
              match.winner === match.player1 
                ? isGrandFinal ? 'bg-accent/20' : 'bg-primary/10' 
                : isGrandFinal ? 'bg-white/10' : 'bg-muted/50'
            }`}>
              <span className={`${match.winner === match.player1 ? (isGrandFinal ? 'text-accent' : 'text-primary') : ''}`} style={{ fontWeight: match.winner === match.player1 ? 700 : 500 }}>
                {p1}
              </span>
              {(!isPlaceholderMatch && match.completed && match.player1Score !== null) && (
                <span className={`px-3 py-1 rounded ${isGrandFinal ? 'bg-white text-primary' : 'bg-white'}`} style={{ fontWeight: 700 }}>
                  {match.player1Score}
                </span>
              )} 
            </div>
            
            <div className="text-center text-xs" style={{ color: isGrandFinal ? '#FFD700' : undefined }}>
              {(!isPlaceholderMatch && match.completed) ? 'VS' : <span className="text-muted-foreground">No match yet</span>}
            </div>
            
            <div className={`flex items-center justify-between p-3 rounded-lg transition-all ${
              match.winner === match.player2 
                ? isGrandFinal ? 'bg-accent/20' : 'bg-primary/10' 
                : isGrandFinal ? 'bg-white/10' : 'bg-muted/50'
            }`}>
              <span className={`${match.winner === match.player2 ? (isGrandFinal ? 'text-accent' : 'text-primary') : ''}`} style={{ fontWeight: match.winner === match.player2 ? 700 : 500 }}>
                {p2}
              </span>
              {(!isPlaceholderMatch && match.completed && match.player2Score !== null) && (
                <span className={`px-3 py-1 rounded ${isGrandFinal ? 'bg-white text-primary' : 'bg-white'}`} style={{ fontWeight: 700 }}>
                  {match.player2Score}
                </span>
              )} 
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading bracket...</p>
        </div>
      </div>
    );
  }

  const grandFinal = matches.find(m => m.id === "grand_final");
  const roundOf16 = getMatchesByRound(1); // Round of 16 (8 matches)
  const quarterFinals = getMatchesByRound(3); // Quarter Finals (4 matches)
  const semiFinals = getMatchesByRound(4); // Semi Finals (2 matches)

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl mb-1" style={{ fontWeight: 700 }}>PoolProLeague</h1>
        <p className="text-muted-foreground">Professional Pool Tournament Platform</p>
        <h2 className="text-2xl mt-4" style={{ fontWeight: 700 }}>Tournament Bracket — 16-Team Single Elimination</h2>
        <div className="mt-2 text-sm text-muted-foreground">Teams of 1–2 players · Pool · <strong>Read-only:</strong> results are posted and managed by admins</div>

        <div className="mt-4 p-3 rounded border bg-yellow-50 text-sm">
          <strong>Match Format Rule:</strong>
          <div className="mt-1">Teams consist of one or two players. Before each match, the team nominates <strong>one player</strong> to play the entire match. No player changes are allowed once the match begins.</div>
        </div>
      </div>

      {/* Desktop Bracket View */}
      <div className="hidden lg:block overflow-x-auto">
        <div className="min-w-[1200px] space-y-8">
          {/* Mirrored Bracket Layout */}
          <div className="grid grid-cols-11 gap-4">
            {/* Round of 16 - Left Side */}
            <div className="col-span-2 space-y-4">
              <div className="text-center mb-4 text-sm text-muted-foreground" style={{ fontWeight: 700 }}>Round of 16</div>
              {roundOf16.slice(0, 4).map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>

            {/* Quarter Finals - Left */}
            <div className="col-span-2 space-y-8 pt-16">
              <div className="text-center mb-4 text-sm text-muted-foreground" style={{ fontWeight: 700 }}>Quarter Finals</div>
              {quarterFinals.slice(0, 2).map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>

            {/* Quarter Finals - Right */}
            <div className="col-span-2 space-y-12 pt-32">
              <div className="text-center mb-4 text-sm text-muted-foreground" style={{ fontWeight: 700 }}>Quarter Finals</div>
              {quarterFinals.slice(2, 4).map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>

            {/* Semi Finals - Left */}
            <div className="col-span-1 pt-48">
              <div className="text-center mb-4 text-sm text-muted-foreground" style={{ fontWeight: 700 }}>Semi Finals</div>
              {semiFinals[0] && <MatchCard match={semiFinals[0]} />}
            </div>

            {/* Grand Final - Center */}
            <div className="col-span-1 flex items-center justify-center pt-8">
              {grandFinal && <MatchCard match={grandFinal} isGrandFinal />}
            </div>

            {/* Semi Finals - Right */}
            <div className="col-span-1 pt-48">
              <div className="text-center mb-4 text-sm text-muted-foreground" style={{ fontWeight: 700 }}>Semi Finals</div>
              {semiFinals[1] && <MatchCard match={semiFinals[1]} />}
            </div>

            {/* spacer for layout (duplicate Quarter Finals removed) */}
            <div className="col-span-2"></div>

            {/* Quarter Finals - Right (continuation) */}
            <div className="col-span-2 space-y-8 pt-16">
              <div className="text-center mb-4 text-sm text-muted-foreground" style={{ fontWeight: 700 }}>Quarter Finals</div>
              {quarterFinals.slice(2, 4).map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>

            {/* Round of 16 - Right Side */}
            <div className="col-span-2 space-y-4">
              <div className="text-center mb-4 text-sm text-muted-foreground" style={{ fontWeight: 700 }}>Round of 16</div>
              {roundOf16.slice(4, 8).map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bracket View - Stacked */}
      <div className="lg:hidden space-y-8">
        {grandFinal && (
          <div className="mb-8">
            <h3 className="text-center mb-4" style={{ fontWeight: 700 }}>Grand Final</h3>
            <MatchCard match={grandFinal} isGrandFinal />
          </div>
        )}

        <div>
          <h3 className="mb-4" style={{ fontWeight: 700 }}>Semi Finals</h3>
          <div className="space-y-4">
            {semiFinals.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4" style={{ fontWeight: 700 }}>Quarter Finals</h3>
          <div className="space-y-4">
            {quarterFinals.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4" style={{ fontWeight: 700 }}>Round of 16</h3>
          <div className="space-y-4">
            {roundOf16.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div> 
      </div>
    </div>
  );
}
