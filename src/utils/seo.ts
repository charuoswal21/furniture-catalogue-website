import { useEffect } from 'react';

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article' | 'product';
  image?: string;
}

function setMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalLink(url: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function usePageSeo({ title, description, ogType = 'website', image, path }: PageSeoMeta) {
  useEffect(() => {
    document.title = title;

    const origin = window.location.origin;
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${origin}${normalizedPath}`;

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:site_name', 'CASAORA');
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    if (image) {
      const absoluteImage = image.startsWith('http') ? image : `${origin}${image}`;
      setMetaTag('property', 'og:image', absoluteImage);
      setMetaTag('name', 'twitter:image', absoluteImage);
    }

    setCanonicalLink(canonicalUrl);
  }, [title, description, ogType, image, path]);
}
