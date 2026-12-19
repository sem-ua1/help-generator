import {generatorExamples} from './generator-examples';

// Public equipment offers checked on 19 December 2026. Missing or ambiguous quotes stay on request.
const offers: Readonly<Partial<Record<string,{uah:number;source:string}>>> = {
  'DE33E0': {uah:691179, source:'https://pack-trade.com/uk/nproduct/dizelnyy_generator_cat_de33e0_440_400_kvt_dttco/'},
  'DE50E0': {uah:784983, source:'https://pack-trade.com/uk/nproduct/dizelnyy_generator_cat_de50e0_podogrev_i_podzaryadka_5acbh/'},
  'DE88E0': {uah:1081203, source:'https://pack-trade.com/en/nproduct/dizelnyy_generator_cat_de88e0_70_4_kvt_ypi4z/'},
  'C110 D5': {uah:1436640, source:'https://220volt.com.ua/ua/generator-dizel-nij-cummins-c110-d5/'},
  'C150 D5': {uah:1856958, source:'https://plusenergy.com.ua/p1600341549-dizelnyj-generator-cummins.html'},
  'C17 D5': {uah:832297, source:'https://elektromotor.com.ua/ua/p1334129565-dizelnyj-generator-cummins.html'},
  'C170D5': {uah:1782720, source:'https://pumpcentre.com.ua/generator-dizelnyj-cummins-power-c170-d5/'},
  'C200 D5e': {uah:2280432, source:'https://vitaltechno.ua/92-dyzelni-heneratory/1301-generator-dizelnij-cummins-c200-d5e'},
  'C22 D5': {uah:769980, source:'https://220volt.com.ua/ua/generator-dizel-nij-cummins-c22-d5/'},
  'C220 D5e': {uah:2430484, source:'https://storgom.ua/ua/product/cummins-c220-d5e.html'},
  'C275 D5': {uah:3173400, source:'https://220volt.com.ua/ua/generator-dizel-nij-cummins-c275-d5/'},
  'C28 D5': {uah:797594, source:'https://electric-gear.com.ua/generator-dizelnij-cummins-c28-d5'},
  'C33 D5': {uah:932635, source:'https://elektromotor.com.ua/ua/p1334502431-dizelnyj-generator-cummins.html'},
  'C330 D5': {uah:3442320, source:'https://pumpcentre.com.ua/generator-dizelnyj-cummins-power-c330-d5/'},
  'C38 D5': {uah:816720, source:'https://220volt.com.ua/ua/generator-dizel-nij-cummins-c38-d5/'},
  'C400 D5': {uah:3956500, source:'https://220volt.com.ua/ua/generator-dizel-nij-cummins-c400-d5/'},
  'C44 D5e': {uah:1008600, source:'https://220volt.com.ua/ua/generator-dizel-nij-cummins-c44-d5/'},
  'C450 D5': {uah:4560510, source:'https://pumpcentre.com.ua/ua/generator-dizelnyj-cummins-power-c450-d5/'},
  'C55 D5e': {uah:1135740, source:'https://storgom.ua/ua/product/cummins-c55-d5e.html'},
  'C66 D5e': {uah:1181170, source:'https://storgom.ua/ua/product/cummins-c66-d5e.html'},
  'C90 D5': {uah:1458458, source:'https://electric-gear.com.ua/generator-dizelnij-cummins-c90-d5'},
  'F35-1': {uah:440000, source:'https://rental-power.com.ua/ua/generator-dizelnij-fg-wilson-f35-1-30-kvt/'},
  'HFW-100 T5': {uah:1156900, source:'https://powergen.com.ua/ua/p41976562-dizel-generator-himoinsa.html'},
  'HFW-125 T5': {uah:1257500, source:'https://powergen.com.ua/ua/p174493236-dizel-generator-himoinsa.html'},
  'HFW-160 T5': {uah:1495000, source:'https://genset.com.ua/uk/product/dizelny-generator-himoinsa-hfw-160-t5/'},
  'HFW-200 T5': {uah:1805000, source:'https://genset.com.ua/uk/product/dizelny-generator-himoinsa-hfw-200-t5/'},
  'HFW-245 T5': {uah:2285000, source:'https://genset.com.ua/uk/product/dizelny-generator-himoinsa-hfw-245-t5/'},
  'HFW-310 T5': {uah:2509970, source:'https://powergen.com.ua/ua/p200712497-dizel-generator-himoinsa.html'},
  'HFW-500 T5': {uah:3214734, source:'https://plusenergy.com.ua/ua/p953901137-dizelnyj-generator-himoinsa.html'},
  'HFW-60 T5': {uah:974000, source:'https://king-tools.com.ua/catalog/dizelnye-generatory/generator_dizelnyy_himoinsa_hfw_60_t5/'},
  'HFW-600 T5': {uah:4393929, source:'https://pack-trade.com/en/nproduct/dizelnyy_generator_himoinsa_hfw_600_t5_525_478_kvt_bwjxx/'},
  'HSF-110 T5': {uah:1058460, source:'https://kverb.uaprom.net/p2991475553-dizelnyj-generator-trehfaznyj.html'},
  'HSF-60 T5': {uah:997977, source:'https://kverb.uaprom.net/g112602862-promyshlennye-generatory-svyshe'},
  'HSY-20 T5': {uah:590000, source:'https://genset.com.ua/product/dizelnyj-generator-himoinsa-hsy-20-t5/'},
  'HSY-25 T5': {uah:615000, source:'https://genset.com.ua/product/dizelnyj-generator-himoinsa-hsy-25-t5/'},
  'HSY-30 T5': {uah:650000, source:'https://genset.com.ua/uk/product/dizelny-generator-himoinsa-hsy-30-t5/'},
  'HSY-50 T5': {uah:704200, source:'https://powergen.com.ua/p1978218979-dizelnyj-generator-himoinsa.html'},
  'HYW-35 T5': {uah:679050, source:'https://electric-gear.com.ua/generator-dizelnij-himoinsa-hyw-35-t5'},
  'HYW-45 T5': {uah:729350, source:'https://electric-gear.com.ua/generator-dizelnij-himoinsa-hyw-45-t5'},
  'G115QS': {uah:1086139, source:'https://pack-trade.com/uk/parts/product/dizelnyy_generator_jcb_g115qs_110_kvt_qf5c2/'},
  'G275QS': {uah:2320389, source:'https://pack-trade.com/nproduct/dizelnyy_generat_jcb_g275qs_220_kvt_vh7ii/'},
  'G45QS': {uah:735612, source:'https://pack-trade.com/nproduct/dizelnyy_generator_jcb_g45qs_45_kvt_059m1/'},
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
