import {NextResponse,type NextRequest} from 'next/server';

export function proxy(request:NextRequest){
  const destination=request.nextUrl.clone();
  destination.searchParams.delete('quiz');
  destination.hash='zayavka';
  return NextResponse.redirect(destination,301);
}

export const config={
  matcher:[{source:'/generatory',has:[{type:'query',key:'quiz',value:'1'}]}],
};
