import { Component, Input, Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  @Input() currentStep: number = 0;
  @Input() maxSteps: number = 5; 
  @Input() isSkippable: boolean = false; 
  @Output() skip = new EventEmitter<void>();
  @Output() previousStep = new EventEmitter<void>();
  @Output() nextStep = new EventEmitter<void>();
}
