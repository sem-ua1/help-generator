import fs from 'node:fs';
import path from 'node:path';
import Script from 'next/script';
import HomeQuiz from './home-quiz';
import {contacts} from '../content/site';
export default function Home(){
 const raw=fs.readFileSync(path.join(process.cwd(),'content/home-template.html'),'utf8');
 const style=raw.match(/<style>([\s\S]*?)<\/style>/)?.[1];
 const body=raw.split('<body>')[1].split('</body>')[0].replace('[ТЕЛЕФОН БУХГАЛТЕРІЇ]',contacts.accountsLabel).replaceAll('[EMAIL]',contacts.email).replace('[БУХГАЛТЕРІЯ_TEL]',contacts.accounts).replace(/<script[\s\S]*?<\/script>/g,'').trim().replace(/^<div[^>]*>/,'').replace(/<\/div>\s*$/,'');
 return <><style>{style}</style><link rel="stylesheet" href="/industrial.css"/><link rel="stylesheet" href="/generator-start.css"/><div role='main' className='home-root' style={{width:'100%',background:'var(--sem-surface)',color:'var(--sem-text)'}} dangerouslySetInnerHTML={{__html:body}}/><HomeQuiz/><Script src="/generator-start.js" strategy="afterInteractive"/></>
}

