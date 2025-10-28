import AsyncStorage from "@react-native-async-storage/async-storage";
const STORAGE_KEY = "@trakman_items";

export const getAllItems = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error("Error reading items:", e);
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
      season: item.category === "TV Show" ? 1 : undefined,
      episode: item.category === "TV Show" ? 1 : undefined,
    };
    items.push(newItem);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return newItem;
  } catch (e) {
    console.error("Error saving item:", e);
    throw e;
  }
};

export const updateItem = async (id, updates) => {
  try {
    const items = await getAllItems();
    const index = items.findIndex((item) => item.id === id);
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
    console.error("Error updating item:", e);
    throw e;
  }
};

export const deleteItem = async (id) => {
  try {
    const items = await getAllItems();
    const filtered = items.filter((item) => item.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.error("Error deleting item:", e);
    throw e;
  }
};

export const incrementProgress = async (id, field = "progress") => {
  try {
    const items = await getAllItems();
    const index = items.findIndex((item) => item.id === id);
    if (index !== -1) {
      if (field === "season") {
        items[index].season = (items[index].season || 1) + 1;
      } else if (field === "episode") {
        items[index].episode = (items[index].episode || 1) + 1;
      } else {
        items[index].progress = (items[index].progress || 0) + 1;
      }
      items[index].lastUpdated = new Date().toISOString();
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return items[index];
    }
  } catch (e) {
    console.error("Error incrementing progress:", e);
    throw e;
  }
};

export const decrementProgress = async (id, field = "progress") => {
  try {
    const items = await getAllItems();
    const index = items.findIndex((item) => item.id === id);
    if (index !== -1) {
      if (field === "season") {
        items[index].season = Math.max(1, (items[index].season || 1) - 1);
      } else if (field === "episode") {
        items[index].episode = Math.max(1, (items[index].episode || 1) - 1);
      } else {
        items[index].progress = Math.max(0, (items[index].progress || 0) - 1);
      }
      items[index].lastUpdated = new Date().toISOString();
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return items[index];
    }
  } catch (e) {
    console.error("Error decrementing progress:", e);
    throw e;
  }
};
