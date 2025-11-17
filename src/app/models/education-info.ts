import { BaseEntity } from "./base-entity";

export interface EducationInfo extends BaseEntity {
  id: number; 
  degreeName: string;
  startingYear: number;
  endingYear?: number | null; 
  institute: string;  
  resultPercentage: number;
  ongoing: boolean; 
}