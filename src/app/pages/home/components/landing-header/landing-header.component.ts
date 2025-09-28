import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { CryptoCurrency } from '../../models';

@Component({
  selector: 'app-landing-header',
  templateUrl: './landing-header.component.html',
  styleUrls: ['./landing-header.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FlexLayoutModule
  ]
})
export class LandingHeaderComponent {

  @Input() currencies: CryptoCurrency[] = [];
  sectionSelected: number = 1;

  constructor() { }


}
