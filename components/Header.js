import { useNavigation } from "@react-navigation/native";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
function Header({ title }) {
  const navigation = useNavigation()
  return (
    <View style={styles.header}>
      <Pressable style={{position: 'absolute', left: 20}} onPress={() => navigation.goBack()}>
        <Image
          style={styles.arrowBack}
          source={require("@/assets/arrow-left.png")}
        />
      </Pressable>
      <Text style={styles.headerTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    paddingTop: 10,
    paddingBottom: 10,
    alignItems: "center",
    position: "relative",
    boxShadow: "0px 5px 5px 0.1px rgba(0, 0, 0, 0.1)",
  },
  arrowBack: {
    width: 24,
    height: 24,
    // position: "absolute",
    // left: 20,
  },
  headerTitle: {
    fontSize: 20,
    color: "#3D3F33",
    fontWeight: "bold",
  },
});

export default Header;
