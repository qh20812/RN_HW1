import {
  Alert,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const handleFollowPress = () => {
    Alert.alert("Added to Cart", "Grilled Salmon Bowl has been added to your cart.", [{ text: "OK" }]);
  };
  const handleMessagePress = () => {
    Alert.alert("Order Now", "Your order has been placed. We will prepare it shortly.", [{ text: "OK" }]);
  };
  const handleShowAlert = () => {
    Alert.alert(
      "Dish Details",
      "Grilled Salmon Bowl: fresh salmon, rice, avocado, edamame, and savory glaze.",
      [{ text: "OK" }],
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.titleWrapper}>
        <Text style={styles.title}>Mini Restaurant Menu</Text>
        <Text style={styles.subtitle}>React Native Homework Project</Text>
      </View>
      <View style={styles.card}>
        <Image
          style={styles.avatar}
          source={{
            uri: "https://imgs.search.brave.com/hgpJ24tUMfmQszhFGPGH-U_oY-QHz2QevlFJZWA3nG4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YWhlYWRvZnRoeW1l/LmNvbS93cC1jb250/ZW50L3VwbG9hZHMv/MjAyMC8wNi90ZXJp/eWFraS1ncmlsbGVk/LXNhbG1vbi1yaWNl/LWJvd2wtMy0xMDI0/eDY4My5qcGc",
          }}
        />
        <View style={styles.infoWrapper}>
          <View style={styles.titleAndDescriptionWrapper}>
            <Text style={styles.name}>Grilled Salmon Bowl</Text>
            <Text style={styles.career}>React Native Newbie</Text>
            <Text numberOfLines={2} style={styles.description}>
              Grilled salmon bowls are a nutritious, protein-packed meal that
              combine flavorful, perfectly cooked salmon with a variety of fresh
              vegetables, grains, and sauces for a balanced dish. They're highly
              customizable and can be ready in under 30 minutes using simple
              ingredients like rice, avocado, edamame, and a savory marinade or
              glaze.
            </Text>
          </View>
          <View style={styles.tagWrapper}>
            <Text style={styles.price}>$12.99</Text>
            <Text style={styles.bestSeller}>BEST SELLER</Text>
          </View>
          <View style={styles.alertBtnWrapper}>
            <TouchableOpacity
              style={styles.addToCartBtn}
              onPress={handleFollowPress}
            >
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.orderNowBtn}
              onPress={handleMessagePress}
            >
              <Text style={styles.orderNowText}>Order Now</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.viewDetailsBtn}
            onPress={handleShowAlert}
          >
            <Text style={styles.viewDetailsText}>View Details</Text>
          </TouchableOpacity>
          <Text style={styles.platformText}>Special layout for Android.</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  avatar: {
    width: "100%",
    height: 200,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  card: {
    backgroundColor: "#fff",
    width: "100%",
    maxWidth: 350,
    alignItems: "center",
    borderRadius: 18,
    shadowColor: "#000",
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 6,
    shadowOpacity: 0.3,
  },
  titleAndDescriptionWrapper: {
    width: "100%",
  },
  infoWrapper: {
    width: "100%",
    padding: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "900",
    marginTop: 10,
  },
  career: {
    fontSize: 16,
    color: "blue",
    fontWeight: "bold",
    marginTop: 5,
  },
  addToCartBtn: {
    backgroundColor: "blue",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
    width: "45%",
    alignItems: "center",
  },
  orderNowBtn: {
    backgroundColor: "green",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
    width: "45%",
    alignItems: "center",
  },
  viewDetailsBtn: {
    backgroundColor: "#0c96ff",
    padding: 14,
    marginTop: 10,
    width: "100%",
    alignItems: "center",
    shadowColor: "black",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    elevation: 6,
  },
  platformText: {
    marginTop: 10,
    color: "#666",
    textAlign: "center",
  },
  alertBtnWrapper: {
    width: "100%",
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  viewDetailsText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Arial",
    textTransform: "uppercase",
    fontWeight: "bold",
  },
  addToCartText: {
    color: "#fff",
    fontWeight: "bold",
  },
  orderNowText: {
    color: "#fff",
    fontWeight: "bold",
  },
  description: {
    textAlign: "left",
    marginTop: 10,
    lineHeight: 22,
    color: "#ccc",
  },
  titleWrapper: {
    marginBottom: 20,
    alignItems: "center",
  },
  tagWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginTop: 10,
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "red",
  },
  bestSeller: {
    fontSize: 12,
    backgroundColor: "lightyellow",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    color: "orange",
    fontWeight: "bold",
  },
});
