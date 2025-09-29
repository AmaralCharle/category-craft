import { v4 as uuidv4 } from 'uuid';
import { CategoryCreated, CategoryUpdated, CategoryActivated, CategoryDeactivated } from './events.js';

export class Category {
  constructor(name, description, id) {
    this.id = id || uuidv4();
    this.name = this.validateName(name);
    this.description = description;
    this.isActive = true;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this._events = [];

    this.addEvent(new CategoryCreated(this.id, {
      name: this.name,
      description: this.description,
      isActive: this.isActive
    }));
  }

  validateName(name) {
    if (!name || name.trim().length === 0) {
      throw new Error('Category name is required');
    }
    if (name.length > 100) {
      throw new Error('Category name must be less than 100 characters');
    }
    return name.trim();
  }

  update(name, description) {
    const oldName = this.name;
    const oldDescription = this.description;

    this.name = this.validateName(name);
    this.description = description;
    this.updatedAt = new Date();

    this.addEvent(new CategoryUpdated(this.id, {
      oldName,
      newName: this.name,
      oldDescription,
      newDescription: this.description
    }));
  }

  activate() {
    if (this.isActive) {
      return; // Already active
    }
    
    this.isActive = true;
    this.updatedAt = new Date();
    
    this.addEvent(new CategoryActivated(this.id, {
      activatedAt: this.updatedAt
    }));
  }

  deactivate() {
    if (!this.isActive) {
      return; // Already inactive
    }
    
    this.isActive = false;
    this.updatedAt = new Date();
    
    this.addEvent(new CategoryDeactivated(this.id, {
      deactivatedAt: this.updatedAt
    }));
  }

  toDict() {
    return {
      className: 'Category',
      id: this.id,
      name: this.name,
      description: this.description,
      isActive: this.isActive,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString()
    };
  }

  static fromDict(data) {
    if (data.className !== 'Category') {
      throw new Error('Invalid class name for Category deserialization');
    }

    const category = new Category(data.name, data.description, data.id);
    category.isActive = data.isActive;
    category.updatedAt = new Date(data.updatedAt);
    
    // Clear the creation event since this is a reconstruction
    category._events = [];
    
    return category;
  }

  // snake_case aliases to align with instructions
  to_dict() {
    return this.toDict();
  }

  static from_dict(data) {
    return Category.fromDict(data);
  }

  getEvents() {
    return [...this._events];
  }

  clearEvents() {
    this._events = [];
  }

  addEvent(event) {
    this._events.push(event);
  }
}