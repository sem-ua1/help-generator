import {generatorExamples} from './generator-examples';

// Lowest public price in Ukraine for a new unit (checked 21 December 2026) minus 2%. Missing or ambiguous quotes stay on request.
const offers: Readonly<Partial<Record<string,{uah:number;source:string}>>> = {
  'DE33E0': {uah:674200, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'DE50E0': {uah:765600, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'DE88E0': {uah:1054600, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C110 D5': {uah:1078700, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C150 D5': {uah:1819800, source:'https://plusenergy.com.ua/p1600341549-dizelnyj-generator-cummins.html'},
  'C17 D5': {uah:815600, source:'https://elektromotor.com.ua/ua/p1334129565-dizelnyj-generator-cummins.html'},
  'C170D5': {uah:1439900, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C200 D5e': {uah:2234800, source:'https://vitaltechno.ua/92-dyzelni-heneratory/1301-generator-dizelnij-cummins-c200-d5e'},
  'C22 D5': {uah:753000, source:'https://220volt.com.ua/ua/generatory/cummins_power_generation/'},
  'C220 D5e': {uah:1733600, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C275 D5': {uah:2248900, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C28 D5': {uah:774600, source:'https://220volt.com.ua/ua/generatory/cummins_power_generation/'},
  'C33 D5': {uah:573000, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C330 D5': {uah:2648600, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C38 D5': {uah:674200, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C400 D5': {uah:2841200, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C44 D5e': {uah:765600, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C450 D5': {uah:3130200, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C55 D5e': {uah:809000, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C66 D5e': {uah:963100, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'C90 D5': {uah:963100, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'F35-1': {uah:440000, source:'https://rental-power.com.ua/ua/generator-dizelnij-fg-wilson-f35-1-30-kvt/'},
  'HFW-100 T5': {uah:1059400, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HFW-125 T5': {uah:1199100, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HFW-160 T5': {uah:1439900, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HFW-200 T5': {uah:1637300, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HFW-245 T5': {uah:2167000, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HFW-310 T5': {uah:2403000, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HFW-500 T5': {uah:3150400, source:'https://plusenergy.com.ua/ua/p953901137-dizelnyj-generator-himoinsa.html'},
  'HFW-60 T5': {uah:910100, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HFW-600 T5': {uah:4285900, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HSF-110 T5': {uah:958300, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HSF-60 T5': {uah:813800, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HSY-20 T5': {uah:428500, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HSY-25 T5': {uah:476700, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HSY-30 T5': {uah:553800, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HSY-50 T5': {uah:621200, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HYW-35 T5': {uah:621200, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'HYW-45 T5': {uah:669300, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'G115QS': {uah:1059400, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'G275QS': {uah:2263300, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
  'G45QS': {uah:717500, source:'https://pack-trade.com/uk/catproducts/generatory_i_osvetitelnye_vyshki/'},
};

const showcase: Readonly<Partial<Record<string,readonly [file:string, ratio:string]>>> = {
  DE88E0:['DE88E0','4 / 3'],
  'C90 D5':['C90-D5','3 / 2'],
  'P110-3':['P110-3','4 / 3'],
  'HSF-110 T5':['HSF-110-T5','3 / 2'],
  G115QS:['G115QS','4 / 3'],
  'C150 D5':['C150-D5','2 / 1'],
};

export function getGeneratorCard(model:{name:string;image:string;fuel?:string}){
  const featured=showcase[model.name];
  return {
    photo:featured?'/images/ranges/showcase/'+featured[0]+'.webp':model.image,
    mobileRatio:featured?.[1]??'4 / 3',
    preserveFrame:!featured||featured[1]==='2 / 1',
    price:offers[model.name]?.uah,
    usedQuote:model.name==='F35-1',
    fuel:model.fuel==='газ'?'Газ':'Дизель',
    example:generatorExamples[model.name],
  };
}

export type GeneratorCard = ReturnType<typeof getGeneratorCard>;
