import { Directive, OnInit, OnDestroy, inject, Renderer2 } from '@angular/core';
import { ContentSettingService } from '../../../core/content-setting.service';

@Directive()
export abstract class BasePersonnageComponent implements OnInit, OnDestroy {
    protected renderer = inject(Renderer2);
    
    // Chaque personnage surcharge cette variable
    abstract themeColor: string;

    constructor(private contentSettingService: ContentSettingService) {}
    showSpoilered = this.contentSettingService.showSpoileredContent();

    ngOnInit(): void {
        document.body.style.setProperty('--bg-color', this.themeColor);
    }

    ngOnDestroy(): void {
        // Restaure la couleur par défaut en quittant la page
        document.body.style.removeProperty('--bg-color');
    }
} 