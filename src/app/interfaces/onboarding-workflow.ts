import { StudentOnboarding } from "../models/student-onboarding";
export interface OnboardingWorkflow {
  validateAndContinue(): boolean;
  MapToModel(model: StudentOnboarding, localModel: any): StudentOnboarding;
}