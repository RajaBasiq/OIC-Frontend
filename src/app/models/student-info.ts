import { BaseEntity } from "./base-entity";

export interface StudentInfo extends BaseEntity {
  id: number;
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: Date | null;
  email: string;
  bloodGroup: string;
  cellNumber: string;
}