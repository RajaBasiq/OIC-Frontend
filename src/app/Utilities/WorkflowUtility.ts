import { ComponentRegistry, ComponentKey } from './ComponentRegistry';

export function GetComponentByName(componentName: ComponentKey): any {
  return ComponentRegistry[componentName];
}