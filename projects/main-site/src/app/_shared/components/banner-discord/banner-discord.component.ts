import { Component, OnDestroy, OnInit } from '@angular/core';

import { environment } from '../../../../environments/app/environment';

import { GlobalService } from '../../../_shared/services/global.service';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-banner-discord',
  templateUrl: './banner-discord.component.html',
  styleUrls: ['./banner-discord.component.css']
})
export class BannerDiscordComponent implements OnInit, OnDestroy {

  widgetData = null;
  loading = true;
  error = false;

  subsDisc = null;

  constructor(
    private gs: GlobalService,
    private api: ApiService
  ) {
    if (this.gs.isBrowser) {
      //
    }
  }

  ngOnInit(): void {
    if (this.gs.isBrowser) {
      this.subsDisc = this.api
        .getData(`https://discord.com/api/guilds/${environment.discord.guild_id}/widget.json`)
        .subscribe({
          next: (res) => {
            this.widgetData = res;
            this.loading = false;
          },
          error: () => {
            this.error = true;
            this.loading = false;
          }
        });
    }
  }

  ngOnDestroy(): void {
    this.subsDisc?.unsubscribe();
  }

  trackByMemberId(index: number, member: any): string {
    return member.id;
  }

}
