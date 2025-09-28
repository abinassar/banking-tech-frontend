import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import { LANGUAGE } from '@core/models';
import { LanguageService } from '@core/services';
import { TranslateModule } from '@ngx-translate/core';
import { TemplateSidenavComponent } from '@shared/components';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FlexLayoutModule,
    MatSidenavModule,
    MatToolbarModule,
    MatMenuModule,
    MatButtonModule,
    MatTooltipModule,
    TranslateModule,
    RouterModule,
    TemplateSidenavComponent
  ]
})
export class HomeComponent implements OnInit {

  constructor(private languageService: LanguageService) { }

  ngOnInit(): void {
  }

  changeLang(spanish: boolean) {
    this.languageService
        .setLanguage.next(spanish ? LANGUAGE.SPANISH : LANGUAGE.ENGLISH);
  }

}
