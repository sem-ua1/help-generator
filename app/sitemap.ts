import {bands,models} from '../content/models';
import {privacyPolicyPath} from '../content/site';
export default function sitemap(){return ['','/generatory','/montazh','/servis','/obiekty','/kontakty','/pro-nas',privacyPolicyPath,...[...bands,...models.map(m=>m.slug)].map(s=>'/generatory/'+s)].map(path=>({url:'https://help-generator.com.ua'+path}))}