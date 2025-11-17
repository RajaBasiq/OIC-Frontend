import { BaseEntity } from "./base-entity";

export interface GuardianInfo extends BaseEntity {
  id: number;
  firstName: string;
  lastName: string;
  relationship: string;
  email: string;
  cellNumber: string;
}