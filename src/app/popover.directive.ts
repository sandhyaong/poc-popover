import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appPopover]',
  standalone: true // ✅ Make the directive standalone
})
export class PopoverDirective {
  @Input() popoverData: any;
  private popoverElement: HTMLElement | null = null;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    event.stopPropagation();

    if (this.popoverElement) {
      this.removePopover();
      return;
    }

    this.createPopover(event);
  }

  private createPopover(event: MouseEvent) {
    if (!this.popoverData) return; // ✅ Prevent undefined errors

    this.popoverElement = this.renderer.createElement('div');
    this.popoverElement!.innerHTML = `
      <div class="popover-content">
        <h4>Row Details</h4>
        <p><strong>ID:</strong> ${this.popoverData.id}</p>
        <p><strong>Name:</strong> ${this.popoverData.name}</p>
        <p><strong>Age:</strong> ${this.popoverData.age}</p>
        <button id="closePopover" class="close-btn">Close</button>
      </div>
    `;

    this.renderer.setStyle(this.popoverElement, 'position', 'absolute');
    this.renderer.setStyle(this.popoverElement, 'background', 'white');
    this.renderer.setStyle(this.popoverElement, 'border', '1px solid #ccc');
    this.renderer.setStyle(this.popoverElement, 'padding', '10px');
    this.renderer.setStyle(this.popoverElement, 'border-radius', '5px');
    this.renderer.setStyle(this.popoverElement, 'box-shadow', '0px 4px 6px rgba(0,0,0,0.1)');
    this.renderer.setStyle(this.popoverElement, 'z-index', '1000');

    const rect = this.el.nativeElement.getBoundingClientRect();
    this.renderer.setStyle(this.popoverElement, 'top', `${rect.top + window.scrollY}px`);
    this.renderer.setStyle(this.popoverElement, 'left', `${rect.left + window.scrollX + rect.width}px`);

    this.renderer.appendChild(document.body, this.popoverElement);
  }

  private removePopover() {
    if (this.popoverElement) {
      this.renderer.removeChild(document.body, this.popoverElement);
      this.popoverElement = null;
    }
  }
}
