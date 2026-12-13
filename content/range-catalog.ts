import {bandOf} from './models';
import selection from './selection.json';

const additionalModels=['C28 D5','HSY-50 T5','C66 D5e','C150 D5','HFW-310 T5'];
export const sortedSelection=[...selection].sort((a,b)=>a.kw-b.kw);

export function rangeCatalogModels(index:number){
  const examples=sortedSelection.filter(model=>model.kw>=10&&bandOf(model.kw)===index&&
    model.fuel!=='газ'&&(model.use||additionalModels.includes(model.name)));
  const cumminsPosition=examples.findIndex(model=>model.name==='C220 D5e');
  if(cumminsPosition>=0){
    const [cummins]=examples.splice(cumminsPosition,1);
    examples.splice(2,0,cummins);
  }
  return examples;
}
