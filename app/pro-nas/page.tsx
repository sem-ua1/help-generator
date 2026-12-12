import Image from 'next/image';
import {Frame} from '../ref';
import {AboutHelpGenerator} from '../company-blocks';
import './about.css';

export const metadata={
 title:'Про нас | Help Generator',
 description:'Команда Help Generator підбирає, монтує та обслуговує генератори для бізнесу.',
 alternates:{canonical:'https://help-generator.com.ua/pro-nas'},
};

export default function About(){
 return <Frame><div className="about-page">
  <AboutHelpGenerator page/>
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
