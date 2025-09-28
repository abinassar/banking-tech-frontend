import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { TemplateSelectComponent } from '@shared/components/template-select';
import { CryptoCurrency } from '../../models';
import { MatOptionModule } from '@angular/material/core';
import { TemplateInputComponent } from '@shared/components';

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
    TemplateInputComponent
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
