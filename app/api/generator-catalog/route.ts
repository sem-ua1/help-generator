import {prepareCatalogueModel,catalogueBatchSize} from '../../../content/catalogue-models';
import {sortedSelection} from '../../../content/range-catalog';

export function GET(request:Request){
  const offset=Number(new URL(request.url).searchParams.get('offset')??0);
  if(!Number.isInteger(offset)||offset<0||offset%catalogueBatchSize!==0||offset>=sortedSelection.length){
    return Response.json({error:'invalid_offset'},{status:400});
  }
  const models=sortedSelection.slice(offset,offset+catalogueBatchSize).map(prepareCatalogueModel);
  const next=offset+models.length;
  return Response.json({models,next:next<sortedSelection.length?next:null},{
    headers:{'Cache-Control':'public, max-age=300, s-maxage=3600'},
  });
}
