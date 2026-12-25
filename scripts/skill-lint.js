const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','skills');let fail=0;
for(const d of fs.readdirSync(root)){
  const p=path.join(root,d,'SKILL.md');const s=fs.readFileSync(p,'utf8');
  const checks=[[/^---\nname: /m,'frontmatter name'],[/description: ".{20,}"/,'quoted description'],[/## Process/,'process'],[/## Quality gate/,'quality gate'],[/## Anti-patterns/,'anti-patterns']];
  for(const [re,label] of checks) if(!re.test(s)){console.log('FAIL',d,label);fail++;}
  if(!s.includes(`name: ${d}`)){console.log('FAIL',d,'name matches folder');fail++;}
}
console.log(fail?`${fail} failures`:'All skills valid');process.exit(fail?1:0);
