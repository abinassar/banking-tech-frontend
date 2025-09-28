import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { LandingHeaderComponent } from "../../components/landing-header/landing-header.component";
import { TranslateService } from '@ngx-translate/core';
import { LanguageService, ToastService } from '@core/services';
import { CurrencyService } from '../../services';
import { CryptoCurrency } from '../../models';
import { LandingBodyComponent, LandingFooterComponent } from '../../components';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
  standalone: true,
  imports: [
    LandingHeaderComponent,
    LandingBodyComponent,
    LandingFooterComponent,
    CommonModule,
    FlexLayoutModule,
  ]
})
export class LandingComponent implements OnInit {

  currencies: CryptoCurrency[] = [];

  constructor(private languageService: LanguageService,
              private currencyService: CurrencyService,
              private toastService: ToastService,
              private translate: TranslateService
  ) { }

  ngOnInit(): void {
    this.getCurrencies();
  }

  getCurrencies() {
    this.currencyService
        .getCryptoCurrencies()
        .subscribe(res => this.currencies = res,
          (err) => this.toastService.error(this.translate.instant('ERROR_GETTING_CURRENCIES'))
        );
  }
}
