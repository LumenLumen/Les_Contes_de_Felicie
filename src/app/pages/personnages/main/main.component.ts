import { Component, HostListener, signal } from '@angular/core';
import { CoreModule } from '../../../core/core.module';
import { BoxComponent } from '../box/box.component';
import { ContentSettingService } from '../../../core/content-setting.service';

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
] as const;

const ADULT_SEQUENCE = [
  'a',
  'd',
  'u',
  'l',
  't',
  'e',
] as const;

@Component({
  imports: [CoreModule, BoxComponent],
  selector: 'app-main',
  styleUrl: './main.component.scss',
  templateUrl: './main.component.html',
})

export class MainComponent {
  protected readonly konamiUnlocked = signal(false);
  private currentIndex = 0;
  private currentIndex2 = 0;

  constructor(private contentSettingService: ContentSettingService) {}
  showCreator : boolean = this.contentSettingService.showCreator();

  @HostListener('window:keydown', ['$event'])
  protected onKeyDown(event: KeyboardEvent): void {
    if (event.ctrlKey || event.altKey || event.metaKey) {
      return;
    }

    const expected = KONAMI_SEQUENCE[this.currentIndex];
    const expected2 = ADULT_SEQUENCE[this.currentIndex2];
    const key = expected.length === 1 ? event.key.toLowerCase() : event.key;

    if (key === expected) {
      this.currentIndex++;

      if (this.currentIndex === KONAMI_SEQUENCE.length) {
        this.currentIndex = 0;
        this.onKonamiCode();
      }
      return;
    }

    if (key === expected2) {
      this.currentIndex2++;

      if (this.currentIndex2 === ADULT_SEQUENCE.length) {
        this.currentIndex2 = 0;
        this.onAdultCode();
      }
      return;
    }

    this.currentIndex = event.key === KONAMI_SEQUENCE[0] ? 1 : 0;
  }

  private onKonamiCode(): void {
    this.konamiUnlocked.update((v) => !v);
    this.contentSettingService.setCreator(true);
    this.showCreator = this.contentSettingService.showCreator();
  }

    private onAdultCode(): void {
    this.contentSettingService.setSpoileredContent(true);
  }
}