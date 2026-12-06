import fs from 'node:fs';
import assert from 'node:assert/strict';

const rows=fs.readFileSync(new URL('./ads.csv',import.meta.url),'utf8')
  .trim().split(/\r?\n/)
  .map(line=>[...line.matchAll(/"((?:[^"]|"")*)"/g)].map(match=>match[1].replaceAll('""','"')));
const [keys,...ads]=rows;
assert.equal(ads.length,5);

for(const ad of ads){
  for(const [field,max,count] of [['Headline',30,15],['Description',90,4],['Path',15,2]]){
    for(let i=1;i<=count;i++){
      const column=field+' '+i;
      const value=ad[keys.indexOf(column)];
      assert.ok(value&&[...value].length<=max,column+': '+value);
    }
  }
}

console.log(`${ads.length} RSA: ${ads.length*15} headlines, ${ads.length*4} descriptions and ${ads.length*2} paths validated`);
