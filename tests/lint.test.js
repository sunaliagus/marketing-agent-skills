const {execSync}=require('child_process');
execSync('node scripts/skill-lint.js',{stdio:'inherit'});
console.log('tests pass');
