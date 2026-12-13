import type { NextConfig } from 'next';
const config: NextConfig = {
  images: {qualities:[75,85]},
  env: {
    LEAD_DEPLOY_CONTEXT: process.env.CONTEXT ?? '',
  },
  async redirects(){
    return [
      {source:'/home.html',destination:'/',permanent:true},
      {source:'/home',destination:'/',permanent:true},
      {source:'/generatory/10-20-kvt',destination:'/generatory/10-30-kvt',permanent:true},
      {source:'/generatory/20-50-kvt',destination:'/generatory/30-50-kvt',permanent:true},
    ];
  },
  devIndicators: false
};
export default config;

