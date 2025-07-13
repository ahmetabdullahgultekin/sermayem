import {useEffect} from 'react';

interface SEOProps {
    title?: string;
    description?: string;
    keywords?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    ogUrl?: string;
    structuredData?: object;
}

const SEO: React.FC<SEOProps> = ({
                                     title = 'Sermaye - Vardiya ve Grup Yönetimi',
                                     description = 'Sermaye ile vardiya planlaması, grup yönetimi ve kazanç takibini kolayca yapın. Modern ve güvenli finansal yönetim çözümü.',
                                     keywords = 'vardiya yönetimi, grup yönetimi, finansal takip, kazanç hesaplama, shift management',
                                     ogTitle,
                                     ogDescription,
                                     ogImage = '/og-image.jpg',
                                     ogUrl = window.location.href,
                                     structuredData
                                 }) => {
    useEffect(() => {
        // Update document title
        document.title = title;

        // Update or create meta tags
        const updateMeta = (name: string, content: string, property = false) => {
            const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
            let meta = document.querySelector(selector) as HTMLMetaElement;

            if (!meta) {
                meta = document.createElement('meta');
                if (property) {
                    meta.setAttribute('property', name);
                } else {
                    meta.setAttribute('name', name);
                }
                document.head.appendChild(meta);
            }

            meta.setAttribute('content', content);
        };

        // Basic meta tags
        updateMeta('description', description);
        updateMeta('keywords', keywords);

        // Open Graph tags
        updateMeta('og:title', ogTitle || title, true);
        updateMeta('og:description', ogDescription || description, true);
        updateMeta('og:image', ogImage, true);
        updateMeta('og:url', ogUrl, true);
        updateMeta('og:type', 'website', true);

        // Twitter Card tags
        updateMeta('twitter:card', 'summary_large_image');
        updateMeta('twitter:title', ogTitle || title);
        updateMeta('twitter:description', ogDescription || description);
        updateMeta('twitter:image', ogImage);

        // Structured data
        if (structuredData) {
            let script = document.querySelector('script[type="application/ld+json"]') as HTMLScriptElement;
            if (!script) {
                script = document.createElement('script') as HTMLScriptElement;
                script.type = 'application/ld+json';
                document.head.appendChild(script);
            }
            script.textContent = JSON.stringify(structuredData);
        }

        // Cleanup function
        return () => {
            // Remove dynamic meta tags on unmount if needed
        };
    }, [title, description, keywords, ogTitle, ogDescription, ogImage, ogUrl, structuredData]);

    return null;
};

export default SEO;
