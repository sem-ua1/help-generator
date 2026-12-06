import Image from 'next/image';
import {Frame} from '../ref';
import './about.css';

export const metadata={
 title:'Про нас | Help Generator',
 description:'Команда Help Generator підбирає, монтує та обслуговує генератори для бізнесу.',
 alternates:{canonical:'https://help-generator.com.ua/pro-nas'},
};

export default function About(){
 return <Frame><div className="about-page">
  <section className="about-hero">
   <div><nav aria-label="Хлібні крихти"><a href="/">Головна</a> / Про нас</nav>
    <h1>Про нас</h1>
    <p>Help Generator — інженерна компанія. Надаємо комплексні рішення для великих комерційних і промислових об’єктів.</p>
    <div className="about-metrics"><span><strong>20+</strong> років на ринку</span><span><strong>500+</strong> реалізованих об’єктів</span></div>
    <a className="about-action" href="/generatory?quiz=1" data-quiz="">Підібрати генератор →</a>
   </div>
   <Image src="/images/about/generator-team.webp" width={900} height={675} alt="Фахівець поруч із промисловим генератором на об’єкті" priority/>
  </section>
  <section className="about-work">
   <div><h2>Комплексні електромонтажні роботи</h2>
    <p>Ведемо повний цикл робіт — від інженерного розрахунку й підбору обладнання до електромонтажу, запуску та сервісу. Узгоджуємо схему захисту й перевіряємо електробезпеку системи перед передачею в експлуатацію.</p>
    <ul><li>Власна монтажна бригада</li><li>Працюємо за договором, з ПДВ</li><li>Обслуговуємо те, що змонтували</li></ul>
    <a href="/obiekty">Дивитись наші об’єкти →</a>
   </div>
   <div className="about-photos">
    <Image src="/images/about/automation-panel.webp" width={480} height={640} alt="Компоненти в шафі автоматики"/>
    <Image src="/images/about/distribution-cabinet.webp" width={480} height={640} alt="Змонтована електророзподільна шафа"/>
   </div>
  </section>
 </div></Frame>;
}
