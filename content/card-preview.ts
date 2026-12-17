// Public equipment price references for the 50–150 kW design preview.
export const cardPreview = {
  DE88E0:{layout:'split',price:1139676,source:'https://pack-trade.com/en/nproduct/dizelnyy_generator_cat_de88e0_70_4_kvt_ypi4z/'},
  'C90 D5':{layout:'panorama',price:1347449,source:'https://pumpcentre.com.ua/ua/dizelnaya-elektrostantsiya-cumminsc90d5/'},
  'P110-3':{layout:'specification',price:1617277,source:'https://220volt.com.ua/ua/generator-dizel-nij-fg-wilson-p110-2-0/'},
  'HSF-110 T5':{layout:'editorial',price:1050323,source:'https://pack-trade.com/uk/nproduct/dizelnyy_generator_himoinsa_hsf_110_t5_107_97_kvt_gamqc/'},
  G115QS:{layout:'split',price:1301110,source:'https://jcbgenerators.com.ua/dizel-generator-jcb-g115qs'},
  'C150 D5':{layout:'split',price:1906500,source:'https://vitaltechno.ua/92-dyzelni-heneratory/1299-generator-cummins-c150-d5',use:'Для резервного живлення виробничого цеху або будівельного майданчика. Інженер перевірить сумарне навантаження й пуск обладнання.'},
} as const;

export type CardPreview = {
  layout: 'split' | 'panorama' | 'specification' | 'editorial';
  price: number;
  source: string;
  use?: string;
};
