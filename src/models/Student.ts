import { Course } from './Course';
import { Assignment } from './Course';

export class Student {
  private _name: string;
  private _email: string;
  private _courses: Course[] = [];

  constructor(name: string, email: string) {
    this._name = name;
    this._email = email;
  }

  get name() { return this._name; }
  get email() { return this._email; }
  get courses() { return this._courses; }

  enroll(course: Course) {
    this._courses.push(course);
  }

  getAllAssignments(): Assignment[] {
    return this._courses.flatMap(c => c.assignments);
  }

  getOverallProgress(): number {
    if (this._courses.length === 0) return 0;
    const totalProgress = this._courses.reduce((sum, c) => sum + c.getProgress(), 0);
    return Math.round(totalProgress / this._courses.length);
  }

  getPendingAssignmentsCount(): number {
    return this.getAllAssignments().filter(a => a.status !== 'completed').length;
  }
}
