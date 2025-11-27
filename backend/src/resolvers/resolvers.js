const Vaccine = require('../models/Vaccine');

module.exports = {
  vaccines: async () => {
    return await Vaccine.find().sort({ createdAt: -1 });
  },
  vaccine: async ({ id }) => {
    return await Vaccine.findById(id);
  },
  createVaccine: async ({ input }) => {
    const v = new Vaccine({ name: input.name, description: input.description });
    return await v.save();
  },
  updateVaccine: async ({ id, input }) => {
    return await Vaccine.findByIdAndUpdate(id, { name: input.name, description: input.description }, { new: true });
  },
  deleteVaccine: async ({ id }) => {
    await Vaccine.findByIdAndDelete(id);
    return 'Eliminado';
  }
};
