import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-69541524/health", (c) => {
  return c.json({ status: "ok" });
});

// Get all tournaments
app.get("/make-server-69541524/tournaments", async (c) => {
  try {
    const tournaments = await kv.get("tournaments");
    if (!tournaments) {
      // Return placeholder tournaments
      return c.json([
        {
          id: "upcoming-1",
          name: "Season 2 - Table Kings Championships",
          date: "TBD",
          entryFee: "R500",
          status: "upcoming",
          maxPlayers: 32
        }
      ]);
    }
    return c.json(tournaments);
  } catch (error) {
    console.log(`Error fetching tournaments: ${error}`);
    return c.json({ error: "Failed to fetch tournaments" }, 500);
  }
});

// Get bracket matches
app.get("/make-server-69541524/bracket/:tournamentId", async (c) => {
  try {
    const tournamentId = c.req.param("tournamentId");
    const matches = await kv.get(`bracket_${tournamentId}`);
    
    if (!matches) {
      // Return placeholder bracket structure
      const placeholderMatches = generatePlaceholderBracket();
      return c.json(placeholderMatches);
    }
    
    return c.json(matches);
  } catch (error) {
    console.log(`Error fetching bracket: ${error}`);
    return c.json({ error: "Failed to fetch bracket" }, 500);
  }
});

// Update match result
app.post("/make-server-69541524/match/update", async (c) => {
  try {
    const { tournamentId, matchId, player1Score, player2Score, winner } = await c.req.json();
    
    const matches = await kv.get(`bracket_${tournamentId}`) || generatePlaceholderBracket();
    
    // Update the specific match
    const matchIndex = matches.findIndex((m: any) => m.id === matchId);
    if (matchIndex !== -1) {
      matches[matchIndex] = {
        ...matches[matchIndex],
        player1Score,
        player2Score,
        winner,
        completed: true
      };
    }
    
    await kv.set(`bracket_${tournamentId}`, matches);
    
    return c.json({ success: true, matches });
  } catch (error) {
    console.log(`Error updating match: ${error}`);
    return c.json({ error: "Failed to update match" }, 500);
  }
});

// Submit registration
app.post("/make-server-69541524/register", async (c) => {
  try {
    const registration = await c.req.json();
    const tournamentId = registration.tournamentId || "PPL-001";

    // Load all registrations (single list keyed as 'registrations')
    const registrations = await kv.get("registrations") || [];

    // Enforce per-tournament 16-team cap
    const teamsForTournament = registrations.filter((r: any) => r.tournamentId === tournamentId);
    if (teamsForTournament.length >= 16) {
      return c.json({ error: "Tournament full: 16 teams max" }, 400);
    }

    // Normalize into a team object
    const playerName = registration.name || "Unknown";
    const teamName = registration.team && registration.team.trim() !== "" ? registration.team : `Solo - ${playerName}`;

    const players = [
      {
        id: `player_${Date.now()}`,
        name: registration.name || "",
        email: registration.email || null,
        phone: registration.phone || null
      }
    ];

    const team = {
      id: `team_${Date.now()}`,
      name: teamName,
      players,
      contactEmail: registration.email || null,
      contactPhone: registration.phone || null,
      paymentReference: registration.paymentReference || null,
      tournamentId,
      registrationDate: new Date().toISOString()
    };

    // Append and persist
    registrations.push(team);
    await kv.set("registrations", registrations);

    return c.json({ success: true, team });
  } catch (error) {
    console.log(`Error submitting registration: ${error}`);
    return c.json({ error: "Failed to submit registration" }, 500);
  }
});

// Get all registrations (for admin)
// Supports optional ?tournamentId= to filter
app.get("/make-server-69541524/registrations", async (c) => {
  try {
    const q = c.req.query();
    const tournamentId = q.tournamentId as string | undefined;

    const registrations = await kv.get("registrations") || [];

    const filtered = tournamentId ? registrations.filter((r: any) => r.tournamentId === tournamentId) : registrations;

    // Map to admin-friendly rows (backwards compatible)
    const mapped = (filtered || []).map((t: any) => {
      const playerNames = (t.players || []).map((p: any) => p.name || '').filter(Boolean);
      return {
        id: t.id,
        name: playerNames.length ? (playerNames.join(' & ')) : t.name || t.players?.[0]?.name || 'Team',
        team: t.name,
        email: t.contactEmail,
        phone: t.contactPhone,
        registrationDate: t.registrationDate || t.timestamp || new Date().toISOString(),
        paymentStatus: 'pending'
      };
    });

    return c.json(mapped);
  } catch (error) {
    console.log(`Error fetching registrations: ${error}`);
    return c.json({ error: "Failed to fetch registrations" }, 500);
  }
});

// Delete a registration by id
app.delete("/make-server-69541524/registrations/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const registrations = await kv.get("registrations") || [];
    const filtered = registrations.filter((r: any) => r.id !== id);
    await kv.set("registrations", filtered);
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error deleting registration: ${error}`);
    return c.json({ error: "Failed to delete registration" }, 500);
  }
});

// Get settings
app.get("/make-server-69541524/settings", async (c) => {
  try {
    const settings = await kv.get("settings");
    if (!settings) {
      // return reasonable defaults
      return c.json({
        siteName: "PoolProLeague",
        primaryColor: "#50C878",
        accentColor: "#FFD700",
        entryFee: "500",
        maxPlayers: 32,
        emailNotifications: true,
        smsNotifications: false,
        autoPublishResults: true,
        requirePaymentConfirmation: true
      });
    }
    return c.json(settings);
  } catch (error) {
    console.log(`Error fetching settings: ${error}`);
    return c.json({ error: "Failed to fetch settings" }, 500);
  }
});

// Save settings
app.post("/make-server-69541524/settings", async (c) => {
  try {
    const settings = await c.req.json();
    await kv.set("settings", settings);
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error saving settings: ${error}`);
    return c.json({ error: "Failed to save settings" }, 500);
  }
});

// Get leaderboard
app.get("/make-server-69541524/leaderboard", async (c) => {
  try {
    const leaderboard = await kv.get("leaderboard");
    
    if (!leaderboard || leaderboard.length === 0) {
      return c.json([]);
    }
    
    return c.json(leaderboard);
  } catch (error) {
    console.log(`Error fetching leaderboard: ${error}`);
    return c.json({ error: "Failed to fetch leaderboard" }, 500);
  }
});

// Add winner to leaderboard
app.post("/make-server-69541524/leaderboard/add", async (c) => {
  try {
    const winner = await c.req.json();
    
    const leaderboard = await kv.get("leaderboard") || [];
    leaderboard.push({
      ...winner,
      id: `winner_${Date.now()}`,
      timestamp: new Date().toISOString()
    });
    
    await kv.set("leaderboard", leaderboard);
    
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error adding to leaderboard: ${error}`);
    return c.json({ error: "Failed to add to leaderboard" }, 500);
  }
});

// Delete a winner by id
app.delete("/make-server-69541524/leaderboard/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const leaderboard = await kv.get("leaderboard") || [];
    const filtered = leaderboard.filter((w: any) => w.id !== id);
    await kv.set("leaderboard", filtered);
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error deleting leaderboard entry: ${error}`);
    return c.json({ error: "Failed to delete leaderboard entry" }, 500);
  }
});

// Helper function to generate placeholder bracket for 16 teams (8 matches round 1)
function generatePlaceholderBracket() {
  const matches = [];

  // Round 1 - 8 matches (16 teams)
  for (let i = 0; i < 8; i++) {
    matches.push({
      id: `r1_m${i}`,
      round: 1,
      player1: `Team ${i * 2 + 1}`,
      player2: `Team ${i * 2 + 2}`,
      player1Score: null,
      player2Score: null,
      winner: null,
      completed: false
    });
  }

  // Round 2 - 4 matches
  for (let i = 0; i < 4; i++) {
    matches.push({
      id: `r2_m${i}`,
      round: 2,
      player1: "TBD",
      player2: "TBD",
      player1Score: null,
      player2Score: null,
      winner: null,
      completed: false
    });
  }

  // Round 3 - 2 matches (Semi Finals)
  for (let i = 0; i < 2; i++) {
    matches.push({
      id: `r3_m${i}`,
      round: 3,
      player1: "TBD",
      player2: "TBD",
      player1Score: null,
      player2Score: null,
      winner: null,
      completed: false
    });
  }

  // Grand Final
  matches.push({
    id: "grand_final",
    round: 4,
    player1: "TBD",
    player2: "TBD",
    player1Score: null,
    player2Score: null,
    winner: null,
    completed: false
  });

  return matches;
}

Deno.serve(app.fetch);