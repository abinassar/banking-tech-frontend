
import { CommonModule } from '@angular/common';
import { Component, 
         forwardRef, 
         Injector, 
         Input, 
         OnInit,
         ChangeDetectorRef, 
         Output,
         EventEmitter} from '@angular/core';
import { ControlValueAccessor, 
         FormControl, 
         NG_VALUE_ACCESSOR, 
         NgControl, 
         ReactiveFormsModule} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgxMaskModule } from 'ngx-mask';
         
@Component({
  selector: 'template-input',
  templateUrl: './template-input.component.html',
  styleUrls: ['./template-input.component.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatTooltipModule,
    NgxMaskModule,
    MatFormFieldModule,
    MatInputModule
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TemplateInputComponent),
      multi: true
    }
  ]
})
export class TemplateInputComponent implements OnInit, ControlValueAccessor {

  @Input() label: string = '';
  @Input() type: 'number' | 'text' | 'password' = 'text';
  @Input() disabled = false;
  @Input() readOnly = false;
  @Input() requiredMarker = false;
  @Input() required = false;
  @Input() minLength = 1;
  @Input() inputMin = null;
  @Input() inputMax = null;
  @Input() maxLength = 1000;
  @Input() appearance: 'legacy' | 'standard' | 'fill' | 'outline' = 'outline';
  @Input() errorMessage: string | null = null;
  @Input() mask: string = '';
  @Input() smallInput: boolean = false;
  @Input() fontSizeInput: string = '18px';
  @Output() onPaste = new EventEmitter<void>();
  @Input() step: number = 1;
  @Input() hint: string = '';
  @Input() showTooltip: boolean = false;
  inputControl = new FormControl();
  ngControl!: NgControl;
  inputValue: any;

  constructor(public injector: Injector,
              private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.ngControl = this.injector.get(NgControl);
    this.inputControl.valueChanges.subscribe(value => {
      const inputValue = this.type === 'number' ? Number(value) : value; 
      this.inputValue = inputValue
      this.propagateChange(inputValue);
    });
  }

  pasteEvent() {
    this.onPaste.emit();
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
    if (isDisabled) {
      this.inputControl.disable();
    } else {
      this.inputControl.enable();
    }
  }

  propagateChange = (_: any) => {};

  propagateTouch = () => {};
}
