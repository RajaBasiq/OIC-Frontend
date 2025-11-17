import { EducationInfo } from "./education-info";
import { GuardianInfo } from "./guardian-info";
import { HostelInfo } from "./hostel-info";
import { LibraryInfo } from "./library-info";
import { StudentInfo } from "./student-info";

export interface StudentDetails {
  id: number;
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: Date;
  email: string;
  bloodGroup: string;
  cellNumber: string;
  // student: StudentInfo
  guardian: GuardianInfo;
  hostel: HostelInfo;
  libraries: LibraryInfo[];
  educations: EducationInfo[];
}