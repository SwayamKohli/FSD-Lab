import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Student } from '../student.model';
import { ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css'],
  standalone: true,
  imports: [ReactiveFormsModule],
})
export class StudentFormComponent {
  @Output() studentAdded = new EventEmitter<Student>();

  studentForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required]
    });
  }

  get fc() {
    return this.studentForm.controls;
  }

  onSubmit() {
    if (this.studentForm.valid) {
      const student: Student = {
        id: Date.now(),
        ...this.studentForm.value
      };
      this.studentAdded.emit(student);
      this.studentForm.reset();
    }
  }
}