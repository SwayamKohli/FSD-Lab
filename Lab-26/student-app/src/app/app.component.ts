import { Component } from '@angular/core';
import { StudentFormComponent } from './student-form/student-form.component';
import { StudentListComponent } from './student-list/student-list.component';
import { Student } from './student.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [StudentFormComponent, StudentListComponent]
})
export class AppComponent {
  students: Student[] = [];

  onStudentAdded(student: Student) {
    this.students.push(student);
  }
}