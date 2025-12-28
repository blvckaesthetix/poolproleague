import { useState, useEffect } from "react";
import { Plus, Trophy, Medal, Crown } from "lucide-react";
import { api } from "../../../utils/api";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

interface Winner {
  id: string;
  player: string;
  tournament: string;
  prize: string;
  date: string;
  position: number;
}

export function AdminLeaderboard() {
  const [winners, setWinners] = useState<Winner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    player: "",
    tournament: "",
    prize: "",
    date: "",
    position: 1
  });

  useEffect(() => {
    fetchWinners();
  }, []);

  const fetchWinners = async () => {
    try {
      const data = await api.get("/make-server-69541524/leaderboard");
      if (Array.isArray(data)) {
        // Filter out any test data that may have been added during smoke tests
        const filtered = data.filter((w: any) => !/Test|CI Tester|R100/i.test((w.player || '') + ' ' + (w.prize || '')));
        setWinners(filtered);
      }
    } catch (e) {
      console.error("Error fetching winners:", e);
      setError("Failed to fetch winners");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = { ...formData };

    try {
      const res = await api.post("/make-server-69541524/leaderboard/add", payload);
      if (res && res.success) {
        await fetchWinners();
        setIsDialogOpen(false);
        setFormData({ player: "", tournament: "", prize: "", date: "", position: 1 });
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else {
        setError("Failed to add winner");
      }
    } catch (e) {
      console.error("Error adding winner:", e);
      setError("Failed to add winner");
    }
  };

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Crown className="w-6 h-6 text-accent" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-700" />;
      default:
        return <Trophy className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getRankBadge = (position: number) => {
    const badges = [
      { bg: "bg-gradient-to-r from-accent to-yellow-500", text: "Champion" },
      { bg: "bg-gradient-to-r from-gray-300 to-gray-500", text: "2nd Place" },
      { bg: "bg-gradient-to-r from-amber-600 to-amber-800", text: "3rd Place" }
    ];
    
    if (position <= 3) {
      return (
        <div className={`${badges[position - 1].bg} text-white px-3 py-1 rounded-full text-xs`} style={{ fontWeight: 700 }}>
          {badges[position - 1].text}
        </div>
      );
    }
    
    return (
      <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs" style={{ fontWeight: 600 }}>
        #{position}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2" style={{ fontWeight: 700 }}>Hall of Fame Management</h1>
          <p className="text-muted-foreground">Add and manage tournament winners</p>
          {saved && (
            <div className="mt-3">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 inline-block">
                <p className="text-green-700" style={{ fontWeight: 600 }}>✓ Winner added successfully</p>
              </div>
            </div>
          )}
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Winner
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Tournament Winner</DialogTitle>
              <DialogDescription>
                Add a new winner to the Hall of Fame
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="player">Player Name</Label>
                <Input
                  id="player"
                  value={formData.player}
                  onChange={(e) => setFormData(prev => ({ ...prev, player: e.target.value }))}
                  placeholder=""
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tournament">Tournament Name</Label>
                <Input
                  id="tournament"
                  value={formData.tournament}
                  onChange={(e) => setFormData(prev => ({ ...prev, tournament: e.target.value }))}
                  placeholder=""
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="prize">Prize Amount</Label>
                <Input
                  id="prize"
                  value={formData.prize}
                  onChange={(e) => setFormData(prev => ({ ...prev, prize: e.target.value }))}
                  placeholder="R15,000"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input
                  id="position"
                  type="number"
                  min="1"
                  max="10"
                  value={formData.position}
                  onChange={(e) => setFormData(prev => ({ ...prev, position: parseInt(e.target.value) }))}
                  required
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-white">
                  Add Winner
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>All Winners</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="py-20 text-center">Loading winners...</div>
          ) : winners.length > 0 ? (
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
                  {winners.map((winner, index) => (
                    <tr 
                      key={winner.id} 
                      className={`border-t border-border transition-all ${
                        winner.position <= 3 ? 'bg-gradient-to-r from-primary/5 to-transparent' : 'hover:bg-muted/30'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {getRankIcon(winner.position)}
                          {getRankBadge(winner.position)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span style={{ fontWeight: winner.position <= 3 ? 700 : 600 }}>{winner.player}</span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{winner.tournament}</td>
                      <td className="px-6 py-4">
                        <span className="text-primary" style={{ fontWeight: 700 }}>{winner.prize}</span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {new Date(winner.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-20 text-center">
              <Trophy className="w-20 h-20 text-muted-foreground/30 mx-auto mb-6" />
              <h3 className="text-xl mb-2 text-muted-foreground" style={{ fontWeight: 700 }}>No Winners Yet</h3>
              <p className="text-muted-foreground mb-6">Add tournament winners to populate the Hall of Fame</p>
              <Button onClick={() => setIsDialogOpen(true)} variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Add First Winner
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
