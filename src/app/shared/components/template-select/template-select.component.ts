import { CommonModule } from '@angular/common';
import {AfterViewInit, Component, ContentChildren, EventEmitter, forwardRef, Injector, Input, OnInit, Output, QueryList, SimpleChanges} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR, NgControl, ReactiveFormsModule} from '@angular/forms';
import {MatOption} from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';

interface DefaultValue {
  value: any
}

interface OptionValue {
  value: any;
  viewValue: any; 
  disabled: boolean
}

@Component({
  selector: 'template-select',
  templateUrl: './template-select.component.html',
  styleUrls: ['./template-select.component.scss'],
  standalone: true,
  imports: [
    MatSelectModule,
    CommonModule,
    MatTooltipModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TemplateSelectComponent),
      multi: true
    }
  ]
})
export class TemplateSelectComponent implements OnInit, 
                                                AfterViewInit, 
                                                ControlValueAccessor {

  @Input() label: string = '';
  @Input() multiple = false;
  @Input() panelClass = '';
  @Input() requiredMarker = false;
  @Input() required = false;
  @Input() appearance: 'fill' | 'outline' = 'outline';
  @Input() labelSize: string = '';
  @ContentChildren(MatOption) queryOptions!: QueryList<MatOption>;
  options: OptionValue[] = [];
  @Input() disabled = false;
  @Input() fontSizeInput: string = '18px';
  @Input() showTooltip: boolean = false;
  @Output() optionSelected: EventEmitter<any | undefined> = new EventEmitter();
  @Output() resetField: EventEmitter<void> = new EventEmitter();
  @Input() showNoSelect: boolean = false;
  @Input() clearOption: boolean = false;
  @Input() hint: string = '';
  ngControl!: NgControl;

  constructor(public injector: Injector) {
  }

  private _value: any;

  get value() {
    return this._value;
  }

  set value(value) {
    if (value) {
      this._value = value;
      this.propagateChange(this._value);
    } else {
      this._value = null;
      this.propagateChange(this._value);
    }
  }

  ngOnInit(): void {
    this.setOptions();
    this.ngControl = this.injector.get(NgControl);
  }

  ngAfterViewInit(): void {
    this.queryOptions.changes.subscribe(() => {
      this.setOptions();
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['clearOption']) {
      this.value = '';
    }
  }

  setOptions() {
    this.options = [];
    setTimeout(() =>
      this.options = this.queryOptions.toArray().map(option => ({
        value: option.value,
        viewValue: option.viewValue,
        disabled: option.disabled
      })), 0);
  }

  clearSelect() {
    this.value = null;
    this.ngControl.reset();
    this.resetField.emit();
  }

  onSelect<T extends DefaultValue>(event: T) {
    this.value = (event.value) ? event.value : null;
    this.optionSelected.emit(this.value);
  }

  onTouch() {
    this.propagateTouch();
  }

  writeValue(value: any): void {
    this.value = value;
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
  }

  propagateTouch = () => {
  }

}
