import SelectList from "@/components/SelectList";
import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Filter({search}) {
  const [address, setAddress] = useState("");
  const houseTypesList = [
    { title: "Single-Family Detached", id: 0 },
    { title: "Duplex", id: 1 },
    { title: "Apartment", id: 2 },
    { title: "Condominium ", id: 3 },
    { title: "Tiny Home", id: 4 },
    { title: "Family House", id: 5 },
  ];
  const [houseType, setHouseType] = useState("");
  const handleSelectHouseType = (houseType) => {
    setHouseType(houseType);
  };
  return (
    <View style={[styles.filter, styles.positionRelative]}>
      <View
        style={[
          styles.inputContainer,
          styles.borderBottom,
          { paddingBottom: 8 },
        ]}
      >
        <Image
          style={styles.iconInput}
          source={require("@/assets/location.png")}
        />
        <TextInput
          style={styles.textInput}
          onChangeText={setAddress}
          value={address}
          placeholder="Province, City, ZIP Code"
          placeholderTextColor="#A3A2A9"
        />
      </View>
      <SelectList
        list={houseTypesList}
        value={houseType}
        select={handleSelectHouseType}
      />
      <Pressable
        style={styles.searchBtn}
        onPress={() => search(houseType, address)}
      >
        <Text style={styles.searchBtnText}>Search</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  filter: {
    backgroundColor: "#fff",
    width: "100%",
    // elevation: 6,
    // shadowColor: "",
    boxShadow: "0px 0px 4px 1px rgba(0, 0, 0, 0.2)",
    borderRadius: 6,
    marginTop: 16,
  },
  positionRelative: {
    position: "relative",
    // zIndex: 2,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    margin: 8,
    justifyContent: "flex-start",
    gap: 8,
  },borderBottom: {
    borderColor: "#B8A594",
    borderBottomWidth: 1,
  },iconInput: {
    width: 20,
    height: 20,
  },textInput: {
    flex: 1,
    color: "#3D3F33",
  },
  searchBtn: {
    backgroundColor: "#B8A594",
    margin: 8,
    padding: 8,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  searchBtnText: {
    color: "#F9FBFC",
    fontWeight: "bold",
    fontSize: 16,
  },
});
