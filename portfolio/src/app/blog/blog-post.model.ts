import { AppLang } from '../i18n/translations';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  /** Título más corto para <title> y redes cuando el del artículo pasa de ~60 caracteres. */
  seoTitle?: string;
  excerpt: string;
  content: string;
  category: string;
  categoryColor: string;
  author: string;
  authorRole: string;
  date: string;
  dateISO: string;
  readTime: string;
  image: string;
  tags: string[];
  featured: boolean;
  /** Idioma del artículo. Sin valor = español. */
  lang?: AppLang;
  /** Versión en inglés: slug del artículo original en español (para hreflang y el switch de idioma). */
  esSlug?: string;
  /** Artículo de precios (solo en español): no se muestra entre los últimos artículos de la home. */
  pricing?: boolean;
}
