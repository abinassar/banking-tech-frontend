import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { TemplateSelectComponent } from '@shared/components/template-select';
import { CryptoCurrency } from '../../models';
import { MatOptionModule } from '@angular/material/core';
import { TemplateInputComponent } from '@shared/components';
import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'app-landing-body',
  templateUrl: './landing-body.component.html',
  styleUrls: ['./landing-body.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FlexLayoutModule,
    ReactiveFormsModule,
    TemplateSelectComponent,
    MatSelectModule,
    MatOptionModule,
    TemplateInputComponent,
    MatExpansionModule
  ]
})
export class LandingBodyComponent {

  @Input() currencies: CryptoCurrency[] = [];
  appsIcons: {
    iconPath: string,
    appName: string
  }[] = [
    {
      iconPath: 'assets/images/apple.png',
      appName: 'MacOS'
    },
    {
      iconPath: 'assets/images/windows.png',
      appName: 'Windows'
    },
    {
      iconPath: 'assets/images/linux.png',
      appName: 'Linux'
    }
  ];

  cryptoCalcForm: FormGroup = this.fb.group({
    cryptoCurrencyValue: this.fb.control(''),
    currencyQuantity: this.fb.control('')
  });

  dollarEquivalent: number | string = 'N/A';
  faqList: {
    faqTitle: string,
    faqResponse: string
  }[] = [
    {
      faqTitle: '¿Qué es un exchange de criptomonedas?',
      faqResponse: 'Los intercambios de criptomonedas son mercados digitales que permiten a los usuarios comprar y vender criptomonedas como Bitcoin, Ethereum y Tether. Binance tiene el mayor intercambio de criptomonedas en términos de volumen de trading.'
    },
    {
      faqTitle: '¿Qué productos ofrece BankingTech?',
      faqResponse: 'BankingTech es el exchange de criptomonedas líder en el mundo y atiende a 235 millones de usuarios registrados en más de 180 países. Con comisiones bajas y más de 300 criptomonedas para operar, BankingTech es el exchange preferido para operar con Bitcoin, Altcoins y otros activos virtuales.'
    },
    {
      faqTitle: 'Cómo percibir ganancias de criptomonedas en BankingTech',
      faqResponse: 'Los usuarios pueden ganar recompensas en más de 180 criptomonedas usando uno de los productos ofrecidos en Binance Earn. Nuestra plataforma ofrece docenas de activos digitales como Bitcoin, Ethereum y stablecoins.'
    }
  ]

  constructor(private fb: FormBuilder) { 
    this.cryptoCalcForm.get('currencyQuantity')?.disable();
    this.setListeners();
  }

  get cryptoImage(): string | null {
    const cryptoSelected: CryptoCurrency = this.cryptoCalcForm.get('cryptoCurrencyValue')?.value;
    if (!cryptoSelected) return null;
    return cryptoSelected.image;
  }

  get cryptoValue(): number | null {
    const cryptoSelected: CryptoCurrency = this.cryptoCalcForm.get('cryptoCurrencyValue')?.value;
    if (!cryptoSelected) return null;
    return cryptoSelected.current_price;
  }

  selectedCrypto(crypto: CryptoCurrency) {
    this.cryptoCalcForm.get('currencyQuantity')?.enable();
  }

  setListeners() {
    this.cryptoCalcForm
        .get('currencyQuantity')
        ?.valueChanges
        .subscribe(cryptoQty => {
          this.dollarEquivalent = this.cryptoValue ? 
                                  cryptoQty * this.cryptoValue :
                                  'N/A'
        });
  }

}
