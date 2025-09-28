import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { CryptoCurrency } from '../../models';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TemplateInputComponent } from '@shared/components';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-landing-header',
  templateUrl: './landing-header.component.html',
  styleUrls: ['./landing-header.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FlexLayoutModule,
    TemplateInputComponent,
    MatButtonModule
  ]
})
export class LandingHeaderComponent {

  @Input() currencies: CryptoCurrency[] = [];
  sectionSelected: number = 1;
  emailForm: FormGroup = this.fb.group({
    email: this.fb.control('')
  });

  constructor(private fb: FormBuilder) { }


}
