import { useEffect } from 'react';

export const useSEO = ({ title, description, keywords, image, url, type = 'website', schema }) => {
    useEffect(() => {
        // --- 1. Basic Meta Tags ---
        if (title) {
            document.title = `${title} | Writeora.ai`;
        }

        const setMeta = (attr, value, content) => {
            if (!content) return;
            let meta = document.querySelector(`meta[${attr}="${value}"]`);
            if (!meta) {
                meta = document.createElement('meta');
                meta.setAttribute(attr, value);
                document.head.appendChild(meta);
            }
            meta.setAttribute('content', content);
        };

        setMeta('name', 'description', description);
        setMeta('name', 'keywords', keywords);

        // --- 2. Open Graph (OG) ---
        setMeta('property', 'og:title', title);
        setMeta('property', 'og:description', description);
        setMeta('property', 'og:type', type);
        setMeta('property', 'og:url', url || window.location.href);
        setMeta('property', 'og:image', image || '/logo.png');

        // --- 3. Twitter Cards ---
        setMeta('name', 'twitter:card', 'summary_large_image');
        setMeta('name', 'twitter:title', title);
        setMeta('name', 'twitter:description', description);
        setMeta('name', 'twitter:image', image || '/logo.png');

        // --- 4. Canonical URL ---
        let link = document.querySelector('link[rel="canonical"]');
        if (!link) {
            link = document.createElement('link');
            link.setAttribute('rel', 'canonical');
            document.head.appendChild(link);
        }
        link.setAttribute('href', url || window.location.href);

        // --- 5. JSON-LD Schema ---
        if (schema) {
            let script = document.querySelector('script[type="application/ld+json"]');
            if (!script) {
                script = document.createElement('script');
                script.type = "application/ld+json";
                document.head.appendChild(script);
            }
            script.text = JSON.stringify(schema);
        }

    }, [title, description, keywords, image, url, type, schema]);
};
