import { StudentInfoComponent } from '../components/student-info/student-info.component';
import { GuardianInfoComponent } from '../components/../components/guardian-info/guardian-info.component';
import { HostelInfoComponent } from '../components/hostel-info/hostel-info.component';
import { LibraryInfoComponent } from '../components/library-info/library-info.component';
import { EducationInfoComponent } from '../components/education-info/education-info.component';

export type ComponentKey = 
  | 'student' 
  | 'guardian' 
  | 'hostel' 
  | 'library'
  | 'education';

export const ComponentRegistry: Record<ComponentKey, any> = {
  student: StudentInfoComponent,
  guardian: GuardianInfoComponent,
  hostel: HostelInfoComponent,
  library: LibraryInfoComponent,
  education: EducationInfoComponent,
};