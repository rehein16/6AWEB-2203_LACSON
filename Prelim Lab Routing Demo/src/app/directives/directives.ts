import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common'; // <-- ADDED NgIf and NgFor

@Component({
  selector: 'app-directives',
  imports: [FormsModule, NgIf, NgFor], // <-- ADDED NgIf and NgFor to imports array
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  // Properties for Conditional Rendering (*ngIf / ngIfElse)
  isStaticNoteVisible: boolean = false;
  isNoteVisible: boolean = true;
  isParagraphVisible: boolean = true;

  // Properties for Conditional Rendering (*ngIf / [ngSwitch])
  monthNameStatic: string = 'Mar';
  monthNameDynamic: string = 'Mar';

  // Methods for Event Binding ((click) events)
  showNote() {
    this.isNoteVisible = true;
  }

  hideNote() {
    this.isNoteVisible = false;
  }

  toggleNote() {
    this.isParagraphVisible = !this.isParagraphVisible;
  }

  citylist: string[] = ["Angeles", "San Fernando", "Mabalacat", "Tarlac", "Bataan"];

  studentList: any[] = [
  {stud_name: 'D Esquivel', course: 'Web Development', isActive:false},
  {stud_name: 'J Dizon', course: 'Network Administration', isActive:false},
  {stud_name: 'F Alejandro', course: 'Systems Development', isActive:false},
  {stud_name: 'J David', course: 'CyberSecurity', isActive:false},
  {stud_name: 'C Quintana', course: 'Web Development', isActive:true},
];
}
