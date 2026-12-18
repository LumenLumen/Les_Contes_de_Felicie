import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ContentSettingService {

    creator : boolean = false;
    spoilered_content : boolean = false;

    public showCreator (): boolean {
        return this.creator;
    }

    public showSpoileredContent (): boolean {
        return this.spoilered_content;
    }

    public setCreator (v : boolean) {
        this.creator = v;
    }

    public setSpoileredContent (v : boolean) {
        this.spoilered_content = v;
    }
}
