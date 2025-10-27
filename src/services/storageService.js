import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@trakman_items';

export const getAllItems = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error reading items:', e);
    return [];
  }
};

export const saveItem = async (item) => {
  try {
    const items = await getAllItems();
    const newItem = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };
    items.push(newItem);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return newItem;
  } catch (e) {
    console.error('Error saving item:', e);
    throw e;
  }
};

export const updateItem = async (id, updates) => {
  try {
    const items = await getAllItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index] = {
        ...items[index],
        ...updates,
        lastUpdated: new Date().toISOString(),
      };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return items[index];
    }
  } catch (e) {
    console.error('Error updating item:', e);
    throw e;
  }
};

export const deleteItem = async (id) => {
  try {
    const items = await getAllItems();
    const filteredItems = items.filter(item => item.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredItems));
  } catch (e) {
    console.error('Error deleting item:', e);
    throw e;
  }
};

export const incrementProgress = async (id) => {
  try {
    const items = await getAllItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index].progress = (items[index].progress || 0) + 1;
      items[index].lastUpdated = new Date().toISOString();
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return items[index];
    }
  } catch (e) {
    console.error('Error incrementing progress:', e);
    throw e;
  }
};

export const decrementProgress = async (id) => {
  try {
    const items = await getAllItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index].progress = Math.max(0, (items[index].progress || 0) - 1);
      items[index].lastUpdated = new Date().toISOString();
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return items[index];
    }
  } catch (e) {
    console.error('Error decrementing progress:', e);
    throw e;
  }
};