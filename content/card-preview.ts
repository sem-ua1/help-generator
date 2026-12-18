import {generatorExamples} from './generator-examples';

// Public equipment prices checked on 18 December 2026. A missing quote stays on request.
const prices: Readonly<Partial<Record<string,number>>> = {
  'P22-6':337719,'F35-1':440000,'F50-1':561883,'P110-3':692960,P1000E1:4931893,
  'C17 D5':717545,'C22 D5':774493,'C28 D5':797272,'C33 D5':831441,'C38 D5':876999,
  'C44 D5e':1036454,'C55 D5e':1138960,'C66 D5e':1184518,'C90 D5':984399,
  'C110 D5':1537596,'C150 D5':1924842,C170D5:1993180,'C200 D5e':2369037,'C220 D5e':2437374,
  'C275 D5':3257426,'C330 D5':3451049,'C400 D5':4669736,'C450 D5':4897528,
  DE33E0:689079,DE50E0:782598,DE88E0:1077918,DE220E0:1771920,
  G45QS:828194,G115QS:1082839,G275QS:2888542,'ML22-FA3':361129,
  'HSY-20 T5':438058,'HSY-25 T5':487278,'HSY-30 T5':566029,'HYW-35 T5':634938,
  'HSY-50 T5':634938,'HYW-45 T5':684159,'HSF-60 T5':782598,'HFW-60 T5':930258,
  'HSF-110 T5':979479,'HFW-100 T5':1082841,'HFW-125 T5':1225578,'HFW-160 T5':1471678,
  'HFW-200 T5':1673478,'HFW-245 T5':2214900,'HFW-310 T5':2456077,'HFW-500 T5':3440478,'HFW-600 T5':4380579,
};

// Corrections to the supplier links in selection.json for the quoted configurations.
export const generatorPriceSources: Readonly<Partial<Record<string,string>>> = {
  'P22-6':'https://energoone.com.ua/dizelnyj-generator-fg-wilson-p22-6-v-koguhe',
  'F35-1':'https://rental-power.com.ua/ua/generator-dizelnij-fg-wilson-f35-1-30-kvt/',
  'F50-1':'https://220volt.com.ua/generator-dizel-nij-fg-wilson-f50-1-0/',
  'P110-3':'https://energoone.com.ua/dizelnyj-generator-fg-wilson-p110-3-v-koguhe',
  P1000E1:'https://energoone.com.ua/dizelnyj-generator-fg-wilson-p1000e1',
  DE33E0:'https://pack-trade.com/uk/nproduct/dizelnyy_generator_cat_de33e0_440_400_kvt_dttco/',
  DE50E0:'https://pack-trade.com/uk/nproduct/dizelnyy_generator_cat_de50e0_podogrev_i_podzaryadka_5acbh/',
  DE88E0:'https://pack-trade.com/en/nproduct/dizelnyy_generator_cat_de88e0_70_4_kvt_ypi4z/',
  DE220E0:'https://pack-trade.com/nproduct/dizelnyy_generator_cat_de220e0_174_4_kvt_4o7d8/',
  'C90 D5':'https://pack-trade.com/uk/nproduct/dizelnyy_generator_cummins_c90d5_zakrytogo_tipa_dqnag/',
  G115QS:'https://pack-trade.com/en/nproduct/dizelnyy_generator_jcb_g115qs_110_kvt_qf5c2/',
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
    price:prices[model.name],
    usedQuote:model.name==='F35-1',
    fuel:model.fuel==='газ'?'Газ':'Дизель',
    example:generatorExamples[model.name],
  };
}

export type GeneratorCard = ReturnType<typeof getGeneratorCard>;
