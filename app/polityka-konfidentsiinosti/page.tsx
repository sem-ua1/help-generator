import type {Metadata} from 'next';
import {Frame} from '../ref';
import {contacts,phone,privacyPolicyPath} from '../../content/site';

export const metadata: Metadata = {
  title:'Політика конфіденційності | Help Generator',
  description:'Як Help Generator обробляє персональні дані, використовує cookies і відповідає на запити щодо ваших даних.',
  alternates:{canonical:'https://help-generator.com.ua'+privacyPolicyPath},
};

const email = contacts.email;

export default function PrivacyPolicy() {
  return (
    <Frame showCta={false}>
      <div className="work-page">
        <article className="work-section privacy-policy">
          <h1>Політика конфіденційності</h1>
          <p>Оновлено <time dateTime="2026-12-06">6 грудня 2026 року</time>.</p>

          <section>
            <h2>Хто обробляє дані</h2>
            <p>Help Generator — проєкт SEM (Спец Електро Монтаж).</p>
            <p>Адреса: вул. Вілмоша Ковача, 15, Ужгород, Закарпатська область, 88000.</p>
            <p>З нами можна зв’язатися за адресою <a href={'mailto:'+email}>{email}</a> або за телефоном <a href={'tel:'+phone}>{phone}</a>.</p>
          </section>

          <section>
            <h2>Які дані збираємо</h2>
            <ul>
              <li>Номер телефону, ім’я (якщо ви його вказали), відповіді на запитання квізу та область, якщо ви її зазначили.</li>
              <li>Опис проблеми та адресу генератора, якщо ви подаєте заявку на сервіс.</li>
              <li>Джерело переходу на сайт, зокрема UTM-параметри та ідентифікатор кліку Google Ads (gclid), а також технічні дані, які збираються за допомогою cookies.</li>
            </ul>
          </section>

          <section>
            <h2>Навіщо використовуємо дані</h2>
            <p>Щоб зв’язатися з вами щодо заявки, підготувати розрахунок і зрозуміти, як покращити сайт та рекламу.</p>
          </section>

          <section>
            <h2>Кому передаємо дані</h2>
            <ul>
              <li>Telegram — для сповіщень про нові заявки.</li>
              <li>Google Analytics і Google Ads — для аналітики сайту та вимірювання ефективності реклами. Google Tag Manager допомагає керувати цими інструментами.</li>
              <li>Netlify — для розміщення сайту та обробки запитів до нього.</li>
            </ul>
            <p>Ми не продаємо персональні дані третім особам.</p>
          </section>

          <section>
            <h2>Cookies</h2>
            <p>Аналітичні та рекламні cookies Google допомагають зрозуміти, як відвідувачі користуються сайтом і які оголошення приводять їх до нас. У налаштуваннях свого браузера відкрийте розділ «Конфіденційність» або «Файли cookie», щоб заблокувати cookies чи видалити вже збережені.</p>
          </section>

          <section>
            <h2>Строк зберігання</h2>
            <p>Дані зберігаємо до 3 років або видаляємо раніше за вашим запитом.</p>
          </section>

          <section>
            <h2>Ваші права</h2>
            <p>За <a href="https://zakon.rada.gov.ua/laws/show/2297-17#Text">Законом України «Про захист персональних даних»</a> ви маєте право отримати доступ до своїх даних, попросити виправити чи видалити їх і відкликати згоду на обробку. Для цього напишіть нам на <a href={'mailto:'+email}>{email}</a> або зателефонуйте за номером <a href={'tel:'+phone}>{phone}</a>.</p>
          </section>
        </article>
      </div>
    </Frame>
  );
}
