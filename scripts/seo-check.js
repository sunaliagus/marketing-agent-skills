const fs=require('fs');const file=process.argv[2];if(!file){console.error('Usage: node scripts/seo-check.js page.html');process.exit(2);}
const s=fs.readFileSync(file,'utf8');
const get=re=>(s.match(re)||[])[1]||'';
const checks=[
 ['Title present',!!get(/<title>([^<]+)/i)],['Title 30-60 chars',get(/<title>([^<]+)/i).length>=30&&get(/<title>([^<]+)/i).length<=60],
 ['Meta description',/name=["']description["']/i.test(s)],['Exactly one H1',(s.match(/<h1[\s>]/gi)||[]).length===1],
 ['Viewport meta',/name=["']viewport["']/i.test(s)],['Canonical',/rel=["']canonical["']/i.test(s)],
 ['Images have alt',![...s.matchAll(/<img(?![^>]*alt=)/gi)].length],['OG tags',/property=["']og:/i.test(s)]];
let fail=0;for(const [n,ok] of checks){console.log(ok?'✓':'✗',n);if(!ok)fail++;}
process.exit(fail?1:0);
