import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CATEGORIES } from "../utils/helpers";

export default function HomeScreen({ navigation }) {
  const categories = [
    { key: CATEGORIES.MOVIE, image: require("../../assets/movie.png") },
    { key: CATEGORIES.TV_SHOW, image: require("../../assets/tv-show.png") },
    { key: CATEGORIES.ANIME, image: require("../../assets/anime.jpg") },
    { key: CATEGORIES.MANGA, image: require("../../assets/manga.png") },
    { key: CATEGORIES.MANHWA, image: require("../../assets/manhwa.jpg") },
  ];

  const navigateToCategory = (category) => {
    navigation.navigate("CategoryList", { category });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Trakman</Text>
        <Text style={styles.subtitle}>Track your entertainment</Text>
      </View>

      <View style={styles.grid}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            style={styles.categoryCard}
            onPress={() => navigateToCategory(cat.key)}
          >
            <Image source={cat.image} style={styles.categoryImage} />
            <Text style={styles.categoryName}>{cat.key}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 16,
    justifyContent: "space-between",
  },
  categoryCard: {
    width: "48%",
    aspectRatio: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  categoryImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginBottom: 12,
    resizeMode: "cover",
  },
});
