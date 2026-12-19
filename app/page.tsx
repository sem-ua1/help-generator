import {InstallationTimeline} from './generatory/installation-timeline';
import fs from 'node:fs';
import path from 'node:path';
import Script from 'next/script';
import {AlreadyHaveGenerator} from './existing-generator';
import {AboutHelpGenerator,WhyHelpGenerator} from './company-blocks';
import {LeadForm} from './lead-form';
import {LeadPopup} from './lead-popup';
import {contacts,phone} from '../content/site';

export default function Home(){
  const raw=fs.readFileSync(path.join(process.cwd(),'content/home-template.html'),'utf8');
  const style=raw.match(/<style>([\s\S]*?)<\/style>/)?.[1];
  const body=raw.split('<body>')[1].split('</body>')[0]
    .replace('[ТЕЛЕФОН БУХГАЛТЕРІЇ]',contacts.accountsLabel)
    .replace('[БУХГАЛТЕРІЯ_TEL]',contacts.accounts)
    .replace(/<script[\s\S]*?<\/script>/g,'').trim().replace(/^<div[^>]*>/,'').replace(/<\/div>\s*$/,'');
  const [services,afterServices]=body.split('<!-- existing-generator -->');
  const [hero,serviceList]=services.split('<!-- turnkey -->');
  const [progress,footer]=afterServices.split('<!-- lead-form -->');
  return <>
    <style>{style}</style>
    <link rel="stylesheet" href="/industrial.css"/>
    <link rel="stylesheet" href="/generator-start.css"/>
    <main className="home-root" style={{width:'100%',background:'var(--sem-surface)',color:'var(--sem-text)'}}>
      <div className="home-fragment" dangerouslySetInnerHTML={{__html:hero}}/>
      <InstallationTimeline/>
      <div className="home-fragment" dangerouslySetInnerHTML={{__html:serviceList}}/>
      <AlreadyHaveGenerator/>
      <LeadPopup id="zayavka-existing" fields="project" withComment={false}/>
      <div className="home-fragment" dangerouslySetInnerHTML={{__html:progress}}/>
      <div data-section="cta"><LeadForm compact withComment={false}/></div>
      <WhyHelpGenerator/>
      <AboutHelpGenerator/>
      <div className="home-fragment" dangerouslySetInnerHTML={{__html:footer}}/>
      <div className="home-mobile-action">
        <a className="lead-button" href="#zayavka">Отримати розрахунок</a>
        <a className="lead-button home-mobile-phone" href={'tel:'+phone} aria-label="Подзвонити інженеру">☎</a>
      </div>
    </main>
    <Script src="/generator-start.js" strategy="afterInteractive"/>
  </>;
}
