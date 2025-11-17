// workflow-item.model.ts
import { Type } from '@angular/core';
import { ComponentKey } from '../Utilities/ComponentRegistry';


export class OICWorkflow {
  componentKey: ComponentKey  ;
  isActive: boolean;
  skippable: boolean;

  constructor(componentKey: ComponentKey, isSkippable: boolean = false, isActive: boolean = true) {
    this.componentKey = componentKey;
    this.isActive = isActive;
    this.skippable = isSkippable;
  }
}