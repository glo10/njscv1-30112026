export default class GenericRepository {
  constructor(model) {
    this.model = model;
  }

  async save(entity) {
    return this.model.create(entity);
  }

  async findAll() {
    return this.model.find().then((results) => results);
  }

  async findOne(objFilter) {
    return this.model.findOne(objFilter).then((entity) => {
      if (entity && entity._id) return entity;
      return { message: `Document ${objFilter.toString()} does not exist` };
    });
  }

  async updateOne(objFilter) {
    return this.model.updateOne(objFilter).then((entity) => {
      if (entity && entity._id) return entity;
      return {
        message: `Document ${objFilter.toString()} does not exist`,
      };
    });
  }
}
