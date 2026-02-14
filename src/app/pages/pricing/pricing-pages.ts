import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-pricing-pages',
  imports: [],
  templateUrl: './pricing-pages.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PricingPage  implements OnInit {
  private title = inject(Title);
  private meta = inject(Meta);

  ngOnInit(): void {
    this.title.setTitle('Pricing Page');
    this.meta.updateTag({
      name: 'description',
      content: 'Este es mi Pricing Page',
    });
    this.meta.updateTag({ name: 'og:title', content: 'Pricing Page' });
    this.meta.updateTag({
      name: 'keywords',
      content: 'Hola,Mundo,Pricing,Curso,Angular,PRO',
    });
  }
}
