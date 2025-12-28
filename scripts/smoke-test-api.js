const KEY = process.env.PUBLIC_ANON_KEY || process.env.VITE_SUPABASE_PUBLIC_ANON_KEY;
// Node 18+ has global fetch
if (typeof fetch === 'undefined') {
  console.error('Global fetch not available in this Node build.');
  process.exit(1);
}
const base = `https://${process.env.SUPABASE_PROJECT_ID || process.env.VITE_SUPABASE_PROJECT_ID}.supabase.co/functions/v1/make-server-69541524`;
if (!KEY) console.warn('PUBLIC_ANON_KEY not set in env, smoke tests may fail');

async function r(path, opts = {}){
  const res = await fetch(base + path, {headers: {Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json'}, ...opts});
  const text = await res.text();
  try{ return JSON.parse(text); }catch(e){ return text; }
}

(async ()=>{
  console.log('Health:');
  console.log(await r('/health'));

  console.log('\nBracket (upcoming-1):');
  console.log((await r('/bracket/upcoming-1')).slice ? `(array ${ (await r('/bracket/upcoming-1')).length } items)` : await r('/bracket/upcoming-1'));

  console.log('\nLeaderboard:');
  console.log(await r('/leaderboard'));

  console.log('\nRegistrations:');
  try{ console.log(await r('/registrations')); }catch(e){ console.error(e.message); }

  console.log('\nSettings (GET):');
  try{ console.log(await r('/settings')); }catch(e){ console.error(e.message); }

  console.log('\nMatch Update (POST):');
  try{ console.log(await r('/match/update', {method: 'POST', body: JSON.stringify({tournamentId:'upcoming-1', matchId:'test_match', player1Score:1, player2Score:0, winner:'Player 1'})})); }catch(e){ console.error(e.message); }

  console.log('\nAdd Winner (POST):');
  try{ console.log(await r('/leaderboard/add', {method:'POST', body: JSON.stringify({player:'CI Tester', tournament:'CI Tourn', prize:'R100', date:'2025-01-01', position:1})})); }catch(e){ console.error(e.message); }

  console.log('\nSave Settings (POST):');
  try{ console.log(await r('/settings', {method:'POST', body: JSON.stringify({siteName:'SmokeTestSite'})})); }catch(e){ console.error(e.message); }

})();