import {catalogModelCount} from '../../content/catalog';
import {catalogPopupId} from '../../content/lead-form';

export function CatalogOffer(){
  return <section className="pick-model catalog-offer">
    <div className="offer-copy">
      <p className="offer-count-line"><strong>{catalogModelCount}</strong> моделей у каталозі підбору</p>
      <h3>Підберемо ідеальний генератор під ваш об’єкт з {catalogModelCount} моделей</h3>
      <p className="offer-summary">Зв’яжемось з вами, з’ясуємо деталі й за 1 день запропонуємо 2–3 варіанти з цінами. Додатково прорахуємо монтаж</p>
      <strong className="offer-bonus">+ 1 рік ТО безкоштовно</strong>
    </div>
    <a className="lead-button" aria-haspopup="dialog" href={'#'+catalogPopupId} data-source="banner">Отримати розрахунок</a>
  </section>;
}
