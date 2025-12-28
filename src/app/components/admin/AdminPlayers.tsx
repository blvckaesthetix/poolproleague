import { useState, useEffect } from "react";
import { Search, Mail, Phone, CheckCircle, XCircle, AlertCircle, Trash2 } from "lucide-react";
import { api } from "../../../utils/api";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";

interface Player {
  id: string;
  name: string;
  team: string;
  email: string;
  phone: string;
  registrationDate: string;
  paymentStatus: "paid" | "pending" | "failed";
}

export function AdminPlayers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      const data = await api.get("/make-server-69541524/registrations");
      if (Array.isArray(data)) {
        setPlayers(data);
      } else if (typeof data === 'string' && data.includes('404')) {
        setError("Registrations endpoint not available. Deploy functions or run locally (see README).");
      } else {
        setError("Failed to fetch registrations");
      }
    } catch (e) {
      console.error("Error fetching registrations:", e);
      setError("Failed to fetch registrations");
    } finally {
      setLoading(false);
    }
  }; 

  const handleDelete = async (id: string) => {
    if (!confirm("Delete registration?")) return;
    try {
      const res = await api.del(`/make-server-69541524/registrations/${id}`);
      if (res && res.success) {
        setPlayers(prev => prev.filter(p => p.id !== id));
      } else {
        setError("Failed to delete registration");
      }
    } catch (e) {
      console.error("Error deleting registration:", e);
      setError("Failed to delete registration");
    }
  };

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    player.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
    player.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getPaymentBadge = (status: string) => {
    const config = {
      paid: { 
        bg: "bg-green-50", 
        text: "text-green-700", 
        icon: CheckCircle,
        label: "Paid" 
      },
      pending: { 
        bg: "bg-yellow-50", 
        text: "text-yellow-700", 
        icon: AlertCircle,
        label: "Pending" 
      },
      failed: { 
        bg: "bg-red-50", 
        text: "text-red-700", 
        icon: XCircle,
        label: "Failed" 
      }
    };
    
    const { bg, text, icon: Icon, label } = config[status as keyof typeof config];
    
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${bg}`}>
        <Icon className={`w-4 h-4 ${text}`} />
        <span className={`text-xs ${text}`} style={{ fontWeight: 600 }}>{label}</span>
      </div>
    );
  };

  const stats = {
    total: players.length,
    paid: players.filter(p => p.paymentStatus === "paid").length,
    pending: players.filter(p => p.paymentStatus === "pending").length,
    failed: players.filter(p => p.paymentStatus === "failed").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2" style={{ fontWeight: 700 }}>Player Management</h1>
        <p className="text-muted-foreground">View and manage registered players</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 hover:border-primary/50 transition-all">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Players</p>
            <p className="text-3xl" style={{ fontWeight: 700 }}>{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="border-2 border-green-200 hover:border-green-400 transition-all">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Paid</p>
            <p className="text-3xl text-green-700" style={{ fontWeight: 700 }}>{stats.paid}</p>
          </CardContent>
        </Card>
        <Card className="border-2 border-yellow-200 hover:border-yellow-400 transition-all">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Pending</p>
            <p className="text-3xl text-yellow-700" style={{ fontWeight: 700 }}>{stats.pending}</p>
          </CardContent>
        </Card>
        <Card className="border-2 border-red-200 hover:border-red-400 transition-all">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Failed</p>
            <p className="text-3xl text-red-700" style={{ fontWeight: 700 }}>{stats.failed}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Players</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search players..."
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="py-20 text-center">Loading registrations...</div>
          ) : error && error.includes('not available') ? (
            <div className="p-6">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-900 mb-2"><strong>Endpoint missing:</strong> {error}</p>
                <p className="text-sm text-muted-foreground">To enable full admin player management, deploy the functions or run them locally (requires Deno). See the README for steps.</p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-6 py-4">Player</th>
                  <th className="text-left px-6 py-4">Team</th>
                  <th className="text-left px-6 py-4">Contact</th>
                  <th className="text-left px-6 py-4">Registration Date</th>
                  <th className="text-left px-6 py-4">Payment Status</th>
                  <th className="text-left px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPlayers.map((player) => (
                  <tr key={player.id} className="border-t border-border hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-primary" style={{ fontWeight: 700 }}>
                            {player.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span style={{ fontWeight: 600 }}>{player.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {player.team}
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{player.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{player.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {new Date(player.registrationDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4">
                      {getPaymentBadge(player.paymentStatus)}
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-red-600 hover:underline flex items-center gap-2" onClick={() => handleDelete(player.id)}>
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}              </tbody>
            </table>
          </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
