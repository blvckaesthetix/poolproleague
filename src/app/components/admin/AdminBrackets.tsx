import { useState, useEffect } from "react";
import { Trophy, Save } from "lucide-react";
import { api } from "../../../utils/api";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";

interface Match {
  id: string;
  round: number;
  player1: string;
  player2: string;
  player1Score: number | null;
  player2Score: number | null;
  winner: string | null;
}

export function AdminBrackets() {
  const [matches, setMatches] = useState<Match[]>([]);

  const [editingMatch, setEditingMatch] = useState<string | null>(null);
  const [tempScores, setTempScores] = useState<{ player1: string; player2: string }>({ player1: "", player2: "" });

  const [loading, setLoading] = useState(true);
  const [savingMatchId, setSavingMatchId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchBracket();
  }, []);

  const fetchBracket = async () => {
    try {
      const data = await api.get("/make-server-69541524/bracket/upcoming-1");
      if (data) setMatches(data);
    } catch (e) {
      console.error("Error fetching bracket:", e);
      setError("Failed to fetch bracket");
    } finally {
      setLoading(false);
    }
  };

  const handleEditMatch = (matchId: string, match: Match) => {
    setEditingMatch(matchId);
    setTempScores({
      player1: match.player1Score?.toString() || "",
      player2: match.player2Score?.toString() || ""
    });
  };

  const handleSaveMatch = async (matchId: string) => {
    const score1 = parseInt(tempScores.player1) || 0;
    const score2 = parseInt(tempScores.player2) || 0;
    const match = matches.find(m => m.id === matchId);
    if (!match) return;

    const winner = score1 > score2 ? match.player1 : score2 > score1 ? match.player2 : null;

    setSavingMatchId(matchId);
    setError(null);

    try {
      const payload = {
        tournamentId: "upcoming-1",
        matchId,
        player1Score: score1,
        player2Score: score2,
        winner
      };

      const res = await api.post("/make-server-69541524/match/update", payload);

      if (res && res.success) {
        setMatches(prev => prev.map(m => {
          if (m.id === matchId) {
            return {
              ...m,
              player1Score: score1,
              player2Score: score2,
              winner,
              completed: true
            };
          }
          return m;
        }));
        setSavedMessage('Match saved successfully');
        setTimeout(() => setSavedMessage(null), 3000);
      } else {
        setError("Failed to save match");
      }
    } catch (e) {
      console.error("Error saving match:", e);
      setError("Failed to save match");
    } finally {
      setSavingMatchId(null);
      setEditingMatch(null);
    }
  };

  const MatchCard = ({ match, isGrandFinal = false }: { match: Match; isGrandFinal?: boolean }) => {
    const isEditing = editingMatch === match.id;
    const cardClasses = isGrandFinal
      ? "bg-primary text-white border-accent border-4 shadow-2xl"
      : "bg-white border-2 hover:border-primary/50";

    return (
      <Card className={`transition-all ${cardClasses}`}>
        <CardContent className="p-4">
          {isGrandFinal && (
            <div className="flex items-center justify-center gap-2 mb-3 pb-3 border-b border-white/20">
              <Trophy className="w-5 h-5 text-accent" />
              <span className="text-sm" style={{ fontWeight: 700, color: '#FFD700' }}>GRAND FINAL</span>
            </div>
          )}
          
          <div className="space-y-3">
            <div className={`flex items-center justify-between p-3 rounded-lg ${
              match.winner === match.player1 
                ? isGrandFinal ? 'bg-accent/20' : 'bg-primary/10' 
                : isGrandFinal ? 'bg-white/10' : 'bg-muted/50'
            }`}>
              <span className={`${match.winner === match.player1 ? (isGrandFinal ? 'text-accent' : 'text-primary') : ''}`} 
                style={{ fontWeight: match.winner === match.player1 ? 700 : 500 }}>
                {match.player1}
              </span>
              {isEditing ? (
                <Input
                  type="number"
                  value={tempScores.player1}
                  onChange={(e) => setTempScores(prev => ({ ...prev, player1: e.target.value }))}
                  className="w-16 h-8 text-center"
                  placeholder="0"
                />
              ) : (
                match.player1Score !== null && (
                  <span className={`px-3 py-1 rounded ${isGrandFinal ? 'bg-white text-primary' : 'bg-white'}`} 
                    style={{ fontWeight: 700 }}>
                    {match.player1Score}
                  </span>
                )
              )}
            </div>
            
            <div className="text-center text-xs" style={{ color: isGrandFinal ? '#FFD700' : undefined }}>VS</div>
            
            <div className={`flex items-center justify-between p-3 rounded-lg ${
              match.winner === match.player2 
                ? isGrandFinal ? 'bg-accent/20' : 'bg-primary/10' 
                : isGrandFinal ? 'bg-white/10' : 'bg-muted/50'
            }`}>
              <span className={`${match.winner === match.player2 ? (isGrandFinal ? 'text-accent' : 'text-primary') : ''}`} 
                style={{ fontWeight: match.winner === match.player2 ? 700 : 500 }}>
                {match.player2}
              </span>
              {isEditing ? (
                <Input
                  type="number"
                  value={tempScores.player2}
                  onChange={(e) => setTempScores(prev => ({ ...prev, player2: e.target.value }))}
                  className="w-16 h-8 text-center"
                  placeholder="0"
                />
              ) : (
                match.player2Score !== null && (
                  <span className={`px-3 py-1 rounded ${isGrandFinal ? 'bg-white text-primary' : 'bg-white'}`} 
                    style={{ fontWeight: 700 }}>
                    {match.player2Score}
                  </span>
                )
              )}
            </div>
            
            <div className="flex gap-2 pt-2">
              {isEditing ? (
                <>
                  <Button 
                    size="sm" 
                    onClick={() => handleSaveMatch(match.id)}
                    className="flex-1 bg-primary hover:bg-primary/90 text-white"
                    disabled={savingMatchId === match.id}
                  >
                    <Save className="w-4 h-4 mr-1" />
                    {savingMatchId === match.id ? "Saving..." : "Save"}
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setEditingMatch(null)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleEditMatch(match.id, match)}
                  className="w-full hover:bg-primary hover:text-white transition-colors"
                >
                  Update Score
                </Button>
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

  if (!loading && matches.length === 0) {
    return (
      <div className="p-6">
        <Card className="border-2">
          <CardContent className="py-12 text-center">
            <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No bracket matches available yet.</p>
            <p className="text-sm text-muted-foreground">Once players register and tournaments are created, bracket data will appear here.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const round1 = matches.filter(m => m.round === 1);
  const round2 = matches.filter(m => m.round === 2);
  const grandFinal = matches.find(m => m.id === "grand_final");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2" style={{ fontWeight: 700 }}>Bracket Management</h1>
        <p className="text-muted-foreground">Update match scores and manage tournament brackets</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          <span style={{ fontWeight: 700 }}>Admin Tip:</span> Click "Update Score" on any match to enter results. 
          The bracket will automatically update and advance winners to the next round.
        </p>
      </div>

      <div className="space-y-8">
        {/* Grand Final */}
        {grandFinal && (
          <div>
            <h3 className="text-xl mb-4 text-center" style={{ fontWeight: 700 }}>Grand Final</h3>
            <div className="max-w-md mx-auto">
              <MatchCard match={grandFinal} isGrandFinal />
            </div>
          </div>
        )}

        {/* Semi Finals */}
        <div>
          <h3 className="text-xl mb-4" style={{ fontWeight: 700 }}>Semi Finals</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {round2.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>

        {/* Quarter Finals */}
        <div>
          <h3 className="text-xl mb-4" style={{ fontWeight: 700 }}>Quarter Finals</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {round1.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
