const base = `https://${process.env.SUPABASE_PROJECT_ID || process.env.VITE_SUPABASE_PROJECT_ID}.supabase.co/functions/v1/make-server-69541524`;
const KEY = process.env.SUPABASE_SERVICE_KEY || process.env.PUBLIC_ANON_KEY || process.env.VITE_SUPABASE_PUBLIC_ANON_KEY;
if (!KEY) console.warn('Supabase key not set in env, cleanup may fail');

async function curl(path, opts = {}){
  const res = await fetch(base + path, {headers: {Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json'}, ...opts});
  const txt = await res.text(); try{ return JSON.parse(txt); }catch(e){ return txt; }
}

(async ()=>{
  const list = await curl('/leaderboard');
  if (!Array.isArray(list)) return console.log('No leaderboard or invalid response', list);
  const toRemove = list.filter(w => /Test|CI Tester|CI Tester|R100/.test(w.player || w.prize || ''));
  console.log('Found', toRemove.length, 'entries to remove');
  for (const item of toRemove) {
    console.log('Deleting', item.id, item.player);
    const res = await curl(`/leaderboard/${item.id}`, {method: 'DELETE'});
    console.log(res);
  }
  console.log('Done');
})();