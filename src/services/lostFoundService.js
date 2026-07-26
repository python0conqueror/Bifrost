import { lostFoundMockData } from '../mockData/lostFoundData';

export const lostFoundService = {
  async getItems(type = 'All') {
    await new Promise((r) => setTimeout(r, 100));
    if (type === 'All') return lostFoundMockData;
    return lostFoundMockData.filter((i) => i.type === type);
  },

  async reportItem(itemData) {
    await new Promise((r) => setTimeout(r, 200));
    const newItem = {
      id: `lf-${Math.floor(100 + Math.random() * 900)}`,
      ...itemData,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Under Review',
    };
    lostFoundMockData.unshift(newItem);
    return newItem;
  },
};
