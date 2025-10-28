import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import ItemCard from "../components/ItemCard";
import {
  getAllItems,
  incrementProgress,
  decrementProgress,
  updateItem,
  deleteItem,
} from "../services/storageService";

export default function CategoryListScreen({ route, navigation }) {
  const { category } = route.params;
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredItems, setFilteredItems] = useState([]);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editValue, setEditValue] = useState("");
  const [editingItem, setEditingItem] = useState(null);

  const loadItems = async () => {
    const allItems = await getAllItems();
    const categoryItems = allItems
      .filter((item) => item.category === category)
      .sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
    setItems(categoryItems);
    setFilteredItems(categoryItems);
  };

  useEffect(() => {
    loadItems();
    const unsubscribe = navigation.addListener("focus", loadItems);
    return unsubscribe;
  }, [navigation, category]);

  useEffect(() => {
    if (searchQuery.trim() === "") setFilteredItems(items);
    else {
      const filtered = items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredItems(filtered);
    }
  }, [searchQuery, items]);

  const handleIncrement = async (id, field) => {
    await incrementProgress(id, field);
    loadItems();
  };

  const handleDecrement = async (id, field) => {
    await decrementProgress(id, field);
    loadItems();
  };

  const handleDelete = async (id) => {
    await deleteItem(id);
    loadItems();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setEditValue(item.name);
    setEditModalVisible(true);
  };

  const saveEdit = async () => {
    if (editValue.trim()) {
      await updateItem(editingItem.id, { name: editValue.trim() });
      setEditModalVisible(false);
      setEditingItem(null);
      loadItems();
    }
  };

  const navigateToAddItem = () => navigation.navigate("AddItem", { category });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{category}</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No items yet. Add your first {category.toLowerCase()}!
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
      />

      {/* Floating Add Button */}
      <TouchableOpacity style={styles.fab} onPress={navigateToAddItem}>
        <MaterialCommunityIcons name="book-plus" size={25} color="#ffffff" />
      </TouchableOpacity>

      {/* Edit Modal */}
      <Modal transparent visible={editModalVisible} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Edit Name</Text>
            <TextInput
              style={styles.modalInput}
              value={editValue}
              onChangeText={setEditValue}
              placeholder="Enter new name"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalSave} onPress={saveEdit}>
                <Text style={styles.modalSaveText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: {
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  title: { fontSize: 24, fontWeight: "bold", color: "#111827" },
  searchContainer: { padding: 16, backgroundColor: "#FFFFFF" },
  searchInput: {
    height: 48,
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#1F2937",
  },
  listContent: { paddingVertical: 16, flexGrow: 1 },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyText: { fontSize: 16, color: "#9CA3AF", textAlign: "center" },
  fab: {
    position: "absolute",
    right: 20,
    bottom: "10%",
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1F2937",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },
  fabText: { fontSize: 32, color: "#FFFFFF", fontWeight: "300" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    width: "80%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#111827",
  },
  modalInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
    color: "#1F2937",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 16,
  },
  modalCancel: { marginRight: 12 },
  modalCancelText: { color: "#6B7280", fontSize: 16 },
  modalSave: {
    backgroundColor: "#1F2937",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  modalSaveText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
