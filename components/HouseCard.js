import { Image, StyleSheet, View, Text } from "react-native";

function HouseCard({ house, index }) {
  return (
    <View style={styles.cardContainer} key={index}>
      <Image style={styles.cardImage} source={house.img} />
      <Image style={styles.heartImage} source={require("@/assets/heart.png")} />
      <View>
        <Text style={styles.cardPrice}>${house.price}</Text>
        <Text style={styles.cardLocation}>{house.location}</Text>
        <View
          style={{
            flexDirection: "row",
            gap: 8,
            marginTop: 8,
            flexWrap: "wrap",
          }}
        >
          <View style={{ flexDirection: "row", gap: 4 }}>
            <Image
              style={{ width: 12, height: 12 }}
              source={require("@/assets/fluent_bed-24-regular.png")}
            />
            <Text style={styles.smallProps}>{house.bedrooms} Bedrooms</Text>
          </View>
          <View style={{ flexDirection: "row", gap: 4 }}>
            <Image
              style={{ width: 12, height: 12 }}
              source={require("@/assets/ph_bathtub.png")}
            />
            <Text style={styles.smallProps}>{house.bathrooms} Bathrooms</Text>
          </View>
          <View style={{ flexDirection: "row", gap: 4 }}>
            <Image
              style={{ width: 12, height: 12 }}
              source={require("@/assets/bi_aspect-ratio.png")}
            />
            <Text style={styles.smallProps}>{house.sqft} sqft</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: "row",
    gap: 14,
    backgroundColor: "#fff",
    elevation: 6,
    borderRadius: 8,
    marginTop: 16,
    padding: 8,
  },
  cardImage: {
    width: 72,
    height: 72,
  },
  cardPrice: {
    fontSize: 20,
    color: "#B8A594",
    fontWeight: "bold",
  },
  cardLocation: {
    fontSize: 12,
    color: "#3D3F33",
    marginTop: 8,
  },
  smallProps: {
    fontSize: 10,
    color: "#A3A2A9",
  },
  heartImage: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 16,
    height: 16,
    margin: 8 
  }
});

export default HouseCard;
