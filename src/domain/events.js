export class CategoryEvent {
  constructor(categoryId, eventType) {
    this.categoryId = categoryId;
    this.timestamp = new Date();
    this.eventType = eventType;
  }

  toJSON() {
    return {
      eventType: this.eventType,
      categoryId: this.categoryId,
      timestamp: this.timestamp.toISOString(),
      details: this.getDetails()
    };
  }

  getDetails() {
    throw new Error('getDetails method must be implemented by subclasses');
  }
}

export class CategoryCreated extends CategoryEvent {
  constructor(categoryId, data) {
    super(categoryId, 'CategoryCreated');
    this.data = data;
  }

  getDetails() {
    return {
      name: this.data.name,
      description: this.data.description,
      isActive: this.data.isActive
    };
  }
}

export class CategoryUpdated extends CategoryEvent {
  constructor(categoryId, data) {
    super(categoryId, 'CategoryUpdated');
    this.data = data;
  }

  getDetails() {
    return {
      changes: {
        name: {
          from: this.data.oldName,
          to: this.data.newName
        },
        description: {
          from: this.data.oldDescription,
          to: this.data.newDescription
        }
      }
    };
  }
}

export class CategoryActivated extends CategoryEvent {
  constructor(categoryId, data) {
    super(categoryId, 'CategoryActivated');
    this.data = data;
  }

  getDetails() {
    return {
      activatedAt: this.data.activatedAt.toISOString()
    };
  }
}

export class CategoryDeactivated extends CategoryEvent {
  constructor(categoryId, data) {
    super(categoryId, 'CategoryDeactivated');
    this.data = data;
  }

  getDetails() {
    return {
      deactivatedAt: this.data.deactivatedAt.toISOString()
    };
  }
}