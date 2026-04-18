/**
 * AcademicEntity.ts
 * Demonstrates Abstraction and Encapsulation.
 */

export type Status = 'pending' | 'in-progress' | 'completed' | 'overdue';

export abstract class AcademicEntity {
  private _id: string;
  private _title: string;
  private _description: string;
  private _createdAt: Date;

  constructor(title: string, description: string = '') {
    this._id = crypto.randomUUID();
    this._title = title;
    this._description = description;
    this._createdAt = new Date();
  }

  // Encapsulation: Getter/Setter
  get id() { return this._id; }
  
  get title() { return this._title; }
  set title(value: string) { this._title = value; }

  get description() { return this._description; }
  set description(value: string) { this._description = value; }

  get createdAt() { return this._createdAt; }

  // Abstraction: All academic entities must have a way to calculate progress
  abstract getProgress(): number;
  
  // Concrete method common to all entities
  getSummary(): string {
    return `${this._title}: ${this._description.substring(0, 50)}${this._description.length > 50 ? '...' : ''}`;
  }
}
