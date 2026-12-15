import { useEffect } from 'react';

/**
 * Keeps the page title and description in step with the current page.
 * SPA routes share one HTML file, so each page sets its own values here.
 */
export function useDocumentMeta(title: string, description: string, noIndex = false) {
  useEffect(() => {
    document.title = title;

    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = descriptionTag?.content ?? '';
    if (descriptionTag) {
      descriptionTag.content = description;
    }

    let robotsTag: HTMLMetaElement | null = null;
    if (noIndex) {
      robotsTag = document.createElement('meta');
      robotsTag.name = 'robots';
      robotsTag.content = 'noindex';
      document.head.appendChild(robotsTag);
    }

    return () => {
      if (descriptionTag) {
        descriptionTag.content = previousDescription;
      }
      robotsTag?.remove();
    };
  }, [title, description, noIndex]);
}
