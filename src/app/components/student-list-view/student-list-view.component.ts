import { Component, OnInit } from '@angular/core';
import { StudentOptimized } from '../../models/student-optimized';
import { StudentService } from '../../service/student-service';

@Component({
  selector: 'app-student-list-view',
  templateUrl: './student-list-view.component.html',
  styleUrl: './student-list-view.component.scss'
})
export class StudentListViewComponent implements OnInit {
  data: StudentOptimized[] = [];
  constructor(
    private studentService: StudentService
  ) {
  }
  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.GetStudents().subscribe(data => {
      data.forEach(student => {
        const datetime = new Date(student.dateOfBirth);
        student.dateOfBirth = datetime.toISOString().split('T')[0];
      })
      this.data = data;
    });
  }
}
