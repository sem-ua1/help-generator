import type {MetadataRoute} from 'next';

export default function robots(): MetadataRoute.Robots {
  if (process.env.CONTEXT === 'production') {
    return {
      rules:{userAgent:'*',allow:'/'},
      sitemap:'https://help-generator.com.ua/sitemap.xml',
    };
  }
  return {rules:{userAgent:'*',disallow:'/'}};
}
