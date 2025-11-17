import{StudentInfo} from './student-info';
import{GuardianInfo} from './guardian-info';
import{EducationInfo} from './education-info';
import{LibraryInfo} from './library-info';
import{HostelInfo} from './hostel-info';
export class StudentOnboarding {
  student!: StudentInfo;
  guardian!: GuardianInfo;
  educations!: EducationInfo[];
  libraries!: LibraryInfo[];
  hostel!: HostelInfo;
}