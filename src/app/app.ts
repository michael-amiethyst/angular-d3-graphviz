import { AfterViewInit, Component, ElementRef, ViewChild, signal } from '@angular/core';
import { graphviz } from 'd3-graphviz';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  protected readonly title = signal('Angular + d3-graphviz');

  @ViewChild('graph') private readonly graphElement?: ElementRef<HTMLDivElement>;

  ngAfterViewInit(): void {
    if (!this.graphElement?.nativeElement) {
      return;
    }

    graphviz(this.graphElement.nativeElement)
      .fit(true)
      .renderDot(`
        digraph G {
          rankdir=LR;
          A -> B;
          B -> C;
          A -> C;
          A [label="Start"];
          C [label="End"];
        }
      `);
  }
}
