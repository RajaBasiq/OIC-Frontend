import { BaseEntity } from "./base-entity";

export interface LibraryInfo extends BaseEntity {
  id: number;
  name: string;
  address: string;
  phoneNumber: string;
  librarianName: string;
}