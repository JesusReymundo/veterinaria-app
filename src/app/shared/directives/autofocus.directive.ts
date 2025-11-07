import { AfterViewInit, Directive, ElementRef, Input } from '@angular/core';

@Directive({
  selector: '[appAutofocus]',
  standalone: true
})
export class AutofocusDirective implements AfterViewInit {
  @Input('appAutofocus') delay = 100; // ms

  constructor(private el: ElementRef<HTMLInputElement | HTMLTextAreaElement>) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      try { this.el.nativeElement.focus(); } catch {}
    }, this.delay);
  }
}
