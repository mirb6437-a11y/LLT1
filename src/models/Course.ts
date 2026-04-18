import { AcademicEntity, Status } from './AcademicEntity';

export class Assignment extends AcademicEntity {
  private _dueDate: Date;
  private _status: Status = 'pending';
  private _weight: number; // Percentage of total grade

  constructor(title: string, dueDate: Date, weight: number = 10) {
    super(title);
    this._dueDate = dueDate;
    this._weight = weight;
  }

  // Implementation of abstract method
  getProgress(): number {
    return this._status === 'completed' ? 100 : 0;
  }

  get dueDate() { return this._dueDate; }
  set dueDate(date: Date) { this._dueDate = date; }

  get status() { return this._status; }
  set status(val: Status) { this._status = val; }

  get weight() { return this._weight; }

  isOverdue(): boolean {
    return this._status !== 'completed' && new Date() > this._dueDate;
  }
}

export class Course extends AcademicEntity {
  private _code: string;
  private _credits: number;
  private _assignments: Assignment[] = [];

  constructor(title: string, code: string, credits: number = 3) {
    super(title);
    this._code = code;
    this._credits = credits;
  }

  get code() { return this._code; }
  get credits() { return this._credits; }
  get assignments() { return this._assignments; }

  addAssignment(assignment: Assignment) {
    this._assignments.push(assignment);
  }

  // Polymorphism: Custom implementation of getProgress
  getProgress(): number {
    if (this._assignments.length === 0) return 0;
    const completed = this._assignments.filter(a => a.status === 'completed').length;
    return Math.round((completed / this._assignments.length) * 100);
  }

  getAverageWeight(): number {
    if (this._assignments.length === 0) return 0;
    return this._assignments.reduce((sum, a) => sum + a.weight, 0) / this._assignments.length;
  }
}
