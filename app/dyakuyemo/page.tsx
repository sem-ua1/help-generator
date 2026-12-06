import type {Metadata} from 'next';
import {Brand,Footer,MessengerLinks} from '../common';
export const metadata: Metadata = {robots:{index:false,follow:false}};

export default function Thanks() {
  return <><header><Brand/></header><main className="thanks"><h1>Дякуємо!</h1><p>Інженер зв’яжеться з вами найближчим часом.</p><MessengerLinks/><a className="primary" href="/">На головну</a></main><Footer/></>
}
