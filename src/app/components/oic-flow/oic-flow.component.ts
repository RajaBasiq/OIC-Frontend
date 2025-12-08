import { AfterViewInit, Component, Type, ViewChild, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { OICWorkflow } from '../../models/oic-workflow';
import { StudentOnboarding } from '../../models/student-onboarding';
import { StudentInfoComponent } from '../student-info/student-info.component';
import { GetComponentByName } from '../../Utilities/WorkflowUtility';
import { OnboardingWorkflow } from '../../interfaces/onboarding-workflow';
import { StudentService } from '../../service/student-service';

@Component({
  selector: 'app-oic-flow',
  templateUrl: './oic-flow.component.html',
  styleUrl: './oic-flow.component.scss'
})
export class OICFlowComponent implements AfterViewInit {
  currentStep = 0;
  currentWorkflow!: any;

  @ViewChild(StudentInfoComponent) studentInfoComponent!: StudentInfoComponent;
  @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;

  workflowSteps: OICWorkflow[] = [
    new OICWorkflow('student', false, true),
    new OICWorkflow('guardian', false, true),
    new OICWorkflow('education', true, true),
    new OICWorkflow('hostel', false, true),
    new OICWorkflow('library', true, true),
  ];
  model: StudentOnboarding;

  constructor(private router: Router, private studentService: StudentService) 
  {
    this.model = new StudentOnboarding();
  }

  ngAfterViewInit(): void {
    const currentWorkflow = this.workflowSteps[this.currentStep];
    const currentComponent = GetComponentByName(currentWorkflow.componentKey);
    this.renderDynamicComponent(currentComponent);
  }
  renderDynamicComponent(component: any): void {
    this.container.clear(); // Clear existing components
    this.currentWorkflow=this.container.createComponent(component);
  }
  next(): void {
    if (this.currentStep <= this.workflowSteps.length - 1) 
    {
      if ((this.currentWorkflow.instance as OnboardingWorkflow).validateAndContinue()) {
        this.model = (this.currentWorkflow.instance as OnboardingWorkflow).MapToModel(this.model, null);
        this.currentStep++;
        if (this.currentStep < this.workflowSteps.length) {
          const currentWorkflow = this.workflowSteps[this.currentStep];
          const currentComponent = GetComponentByName(currentWorkflow.componentKey);
          this.renderDynamicComponent(currentComponent);
        }
      }
      if (this.currentStep >= this.workflowSteps.length) {
      console.log('Final Model:', this.model);
      this.studentService.OnBoardStudent(this.model).subscribe(data => {
        console.log('Onboarded student:', data);
        this.reset();
      });
    }
    }
  }
  back(): void {
    if (this.currentStep > 0) 
    {
      this.currentStep--;
      const currentWorkflow = this.workflowSteps[this.currentStep];
      const currentComponent = GetComponentByName(currentWorkflow.componentKey);
      this.renderDynamicComponent(currentComponent);
    }
  }

  skip(): void 
  {
      this.currentStep++;
      const currentWorkflow = this.workflowSteps[this.currentStep];
      const currentComponent = GetComponentByName(currentWorkflow.componentKey);
      this.renderDynamicComponent(currentComponent);
  }
  reset() :void{
    this.currentStep=0;
    this.ngAfterViewInit();
}
}
