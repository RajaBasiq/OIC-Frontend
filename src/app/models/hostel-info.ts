import { BaseEntity } from "./base-entity";

export interface HostelInfo extends BaseEntity {
    id: number ;
    name: string;
    phoneNumber: string;
    wardenName: string;
    capacity: number;
    Address: string;
}