import { CommonModule } from '@angular/common';
import {Component, forwardRef, Injector, Input, OnInit} from '@angular/core';
import {UntypedFormControl, NG_VALUE_ACCESSOR, NgControl, ReactiveFormsModule} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'template-text-area',
  templateUrl: './template-text-area.component.html',
  styleUrls: ['./template-text-area.component.scss'],
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    CommonModule
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TemplateTextAreaComponent),
      multi: true
    }
  ]
})
export class TemplateTextAreaComponent implements OnInit {
  @Input() label: string = '';
  @Input() type: 'text' | 'password' = 'text';
  @Input() disabled = false;
  @Input() requiredMarker = false;
  @Input() required = false;
  @Input() minLength = 1;
  @Input() maxLength = 1000;
  @Input() appearance: 'legacy' | 'standard' | 'fill' | 'outline' = 'outline';
  @Input() hint: string = '';
  @Input() fontSizeInput: string = '18px';
  inputControl = new UntypedFormControl(null);
  ngControl!: NgControl;

  constructor(public injector: Injector) {
  }

  ngOnInit(): void {
    this.ngControl = this.injector.get(NgControl);
    this.inputControl.valueChanges.subscribe(value => this.propagateChange(value));
  }

  onTouch() {
    this.propagateTouch();
  }

  writeValue(value: any): void {
    this.inputControl.setValue(value);
  }

  registerOnChange(fn: any): void {
    this.propagateChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.propagateTouch = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  propagateChange = (_: any) => {
  };

  propagateTouch = () => {
  };

}
