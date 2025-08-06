import { Injectable, computed, signal } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScreenService {
  private breakpointObserver = inject(BreakpointObserver);

  private readonly breakpoints = {
    mobile: '(max-width: 767px)',
    tablet: '(min-width: 768px) and (max-width: 1439px)',
    desktop: '(min-width: 1440px)'
  };

  private screenType = signal<'mobile' | 'tablet' | 'desktop'>('desktop');

  constructor() {
    this.breakpointObserver
      .observe(Object.values(this.breakpoints))
      .subscribe(result => {
        if (result.breakpoints[this.breakpoints.mobile]) {
          this.screenType.set('mobile');
        } else if (result.breakpoints[this.breakpoints.tablet]) {
          this.screenType.set('tablet');
        } else {
          this.screenType.set('desktop');
        }
      });
  }

  // API pública
  readonly isMobile = computed(() => this.screenType() === 'mobile');
  readonly isTablet = computed(() => this.screenType() === 'tablet');
  readonly isDesktop = computed(() => this.screenType() === 'desktop');
  readonly type = computed(() => this.screenType());
}
