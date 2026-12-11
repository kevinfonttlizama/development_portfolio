import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { BlogPost } from '../../blog/blog-post.model';

/**
 * Portada · Guías: las 3 últimas entradas del blog que no son de precios (PLAN §2.3 punto 8).
 * La lista la calcula HomeComponent (latestPosts) y llega por [posts]. Solo el título de cada
 * artículo, con su enlace (el presupuesto de palabras de la portada es corto). Usa las claves
 * home.blog.* de siempre.
 */
@Component({
  selector: 'app-px-guides',
  templateUrl: './px-guides.component.html',
  styleUrls: ['./px-guides.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PxGuidesComponent {
  @Input() posts: readonly BlogPost[] = [];

  trackSlug(_: number, post: BlogPost): string { return post.slug; }
}
