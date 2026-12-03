import GenericRepository from "./generic-repository.js";

export default class TeamRepository extends GenericRepository {
  constructor(model) {
    super(model);
  }

  async findOne(id) {
    const filter =  { id }
    return super.findOne(filter)
  }
}