import {catalogModelCount} from '../../content/catalog';
import {catalogPopupId} from '../../content/lead-form';

export function CatalogOffer({layout}:{layout:'desktop'|'mobile'}){
  return <section className={'catalog-offer catalog-offer-'+layout}>
    <div className="offer-copy">
      {layout==='mobile'&&<p className="offer-count-line"><strong>{catalogModelCount}</strong> моделей у каталозі підбору</p>}
      <h3>Підберемо ідеальний генератор під ваш об’єкт</h3>
      <p className="offer-summary">{layout==='desktop'?'Зв’яжемось, з’ясуємо деталі, запропонуємо':'Запропонуємо'} 2–3 варіанти з цінами та прорахуємо монтаж</p>
    </div>
    <a className="lead-button" aria-haspopup="dialog" href={'#'+catalogPopupId} data-source="banner">Отримати розрахунок</a>
  </section>;
}
