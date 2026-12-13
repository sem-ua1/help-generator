import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Script from 'next/script';
import '../public/sem-palette.css';
import './page.css';
import './work-design.css';
import './generator-photos.css';
const manrope = Manrope({subsets:['latin','cyrillic'],weight:['400','500','600','700','800'],display:'swap'});
const isProduction = process.env.CONTEXT === 'production';
export const metadata: Metadata = {title:'Генератори для бізнесу під ключ | Help Generator',description:'Підбір потужності, постачання, монтаж з АВР і сервіс. Отримайте розрахунок для вашого об’єкта за 1 день.',robots:{index:isProduction,follow:isProduction},verification:{google:'PPGZlOQubDfFwEB84YMMWNUW0E4lUs7dQB6gzIsEULM'}};
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="uk"><body className={manrope.className}>{children}<Script src="/mobile-header.js" strategy="afterInteractive"/><Script src="/engagement.js" strategy="afterInteractive"/>{process.env.NEXT_PUBLIC_GTM_ID && <Script id='gtm-start' strategy='beforeInteractive'>{"window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});"}</Script>}{process.env.NEXT_PUBLIC_GTM_ID && <Script src={"https://www.googletagmanager.com/gtm.js?id="+encodeURIComponent(process.env.NEXT_PUBLIC_GTM_ID)} strategy="afterInteractive"/>}<Script src="/attribution.js" strategy="afterInteractive"/></body></html>
}



