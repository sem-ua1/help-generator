import {getGeneratorCard} from './card-preview';
import {generatorDetails,manufacturerCountries} from './generator-profiles';
import type {sortedSelection} from './range-catalog';
import type {QuizModel} from './power-quiz';

export function prepareCatalogueModel(model:(typeof sortedSelection)[number]){
  return {
    code:model.name,manufacturer:model.brand,country:manufacturerCountries[model.brand],kw:model.kw,
    detail:generatorDetails[model.name],card:getGeneratorCard(model),studio:!!model.studioPhoto,
  };
}

export type CatalogueModel=ReturnType<typeof prepareCatalogueModel>;

export function quizModel(model:CatalogueModel):QuizModel{
  return {name:model.manufacturer+' '+model.code,kw:model.kw,photo:model.card.photo,price:model.card.price};
}

export const catalogueBatchSize=12;
