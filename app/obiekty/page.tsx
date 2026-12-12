import {Frame} from '../ref';
import {ObjectGallery} from './object-gallery';

export const metadata={title:'Реалізовані об’єкти | Help Generator'};

export default function Page(){
 return <Frame><section className="ref-extra objects-page">
  <h1>Реалізовані об’єкти</h1>
  <ObjectGallery/>
 </section></Frame>;
}
