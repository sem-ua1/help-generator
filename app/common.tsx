import Image from 'next/image';
import {phone,phoneLabel,privacyPolicyPath,telegramUrl} from '../content/site';
export function Brand() {
  return <a className="brand hg-logo" href="/" aria-label="Help Generator — головна"><Image src="/images/help-generator-logo.png" width={618} height={329} unoptimized alt="Help Generator"/></a>
}
export function MessengerLinks(){
  return <div className="messengers"><a href={'viber://chat?number='+encodeURIComponent(phone)}>Viber</a><a href={telegramUrl}>Telegram</a><a href={'tel:'+phone}>Подзвонити</a></div>
}
export function Footer(){
  return <footer><Brand/><p>Підбір, постачання, монтаж з АВР і сервіс.</p><a href={'tel:'+phone}>{phoneLabel}</a><a href="/montazh">Монтаж і АВР</a><small>© 2026 Help Generator</small><a href={privacyPolicyPath}>Політика конфіденційності</a></footer>
}

