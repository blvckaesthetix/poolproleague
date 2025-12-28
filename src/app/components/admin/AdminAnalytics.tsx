import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

export function AdminAnalytics() {
  const participationData = [
    { month: "Jan", players: 45 },
    { month: "Feb", players: 52 },
    { month: "Mar", players: 68 },
    { month: "Apr", players: 71 },
    { month: "May", players: 85 },
    { month: "Jun", players: 92 },
  ];

  const revenueData = [
    { month: "Jan", revenue: 22500 },
    { month: "Feb", revenue: 26000 },
    { month: "Mar", revenue: 34000 },
    { month: "Apr", revenue: 35500 },
    { month: "May", revenue: 42500 },
    { month: "Jun", revenue: 46000 },
  ];

  const tournamentStatusData = [
    { name: "Upcoming", value: 5, color: "#3B82F6" },
    { name: "Active", value: 2, color: "#50C878" },
    { name: "Completed", value: 12, color: "#6B7280" },
  ];

  const paymentStatusData = [
    { name: "Paid", value: 248, color: "#10B981" },
    { name: "Pending", value: 32, color: "#F59E0B" },
    { name: "Failed", value: 8, color: "#EF4444" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2" style={{ fontWeight: 700 }}>Analytics Dashboard</h1>
        <p className="text-muted-foreground">Track tournament performance and player engagement</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-2 hover:border-primary/50 transition-all">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Avg. Participation</p>
            <p className="text-3xl text-primary mb-1" style={{ fontWeight: 700 }}>69</p>
            <p className="text-xs text-green-600" style={{ fontWeight: 600 }}>↑ 23% from last month</p>
          </CardContent>
        </Card>
        <Card className="border-2 hover:border-primary/50 transition-all">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Revenue Growth</p>
            <p className="text-3xl text-accent mb-1" style={{ fontWeight: 700 }}>18%</p>
            <p className="text-xs text-green-600" style={{ fontWeight: 600 }}>↑ Trending upward</p>
          </CardContent>
        </Card>
        <Card className="border-2 hover:border-primary/50 transition-all">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Completion Rate</p>
            <p className="text-3xl text-blue-600 mb-1" style={{ fontWeight: 700 }}>94%</p>
            <p className="text-xs text-green-600" style={{ fontWeight: 600 }}>↑ 5% improvement</p>
          </CardContent>
        </Card>
        <Card className="border-2 hover:border-primary/50 transition-all">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Player Retention</p>
            <p className="text-3xl text-purple-600 mb-1" style={{ fontWeight: 700 }}>87%</p>
            <p className="text-xs text-green-600" style={{ fontWeight: 600 }}>↑ Strong retention</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Player Participation Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={participationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="players" fill="#50C878" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number) => `R${value.toLocaleString()}`}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#FFD700" 
                  strokeWidth={3}
                  dot={{ fill: '#FFD700', r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Tournament Status Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={tournamentStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {tournamentStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Payment Status Overview</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={paymentStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {paymentStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <h3 className="text-sm text-muted-foreground mb-2">Total Tournaments Hosted</h3>
            <p className="text-4xl text-primary mb-2" style={{ fontWeight: 700 }}>19</p>
            <p className="text-xs text-muted-foreground">Since platform launch</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
          <CardContent className="pt-6">
            <h3 className="text-sm text-muted-foreground mb-2">Total Revenue Generated</h3>
            <p className="text-4xl text-accent mb-2" style={{ fontWeight: 700 }}>R186K</p>
            <p className="text-xs text-muted-foreground">Lifetime earnings</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-blue-25 border-blue-200">
          <CardContent className="pt-6">
            <h3 className="text-sm text-muted-foreground mb-2">Active Community</h3>
            <p className="text-4xl text-blue-600 mb-2" style={{ fontWeight: 700 }}>412</p>
            <p className="text-xs text-muted-foreground">Registered players</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
