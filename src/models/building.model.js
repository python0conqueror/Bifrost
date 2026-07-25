export const createBuildingModel = (data = {}) => ({
  id: data.id || '',
  name: data.name || '',
  code: data.code || '',
  floors: data.floors || 1,
  occupancy: data.occupancy || 0,
  maxCapacity: data.maxCapacity || 100,
  temperature: data.temperature || '22°C',
  status: data.status || 'Active',
  coordinates: data.coordinates || [0, 0],
});
