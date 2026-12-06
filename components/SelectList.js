import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  View,
  StyleSheet,
  Text,
  Image,
  TextInput,
} from "react-native";
import {
  useClickOutside,
} from "react-native-click-outside";
import Rotate from "@/components/Rotate";

export default function SelectList({ list, value, select }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const [modalVisible, setModalVisible] = useState(false);
  const refModal = useClickOutside(() => {
    setModalVisible(false);
  });

  useEffect(() => {
    const animation = Animated.timing(opacity, {
      toValue: modalVisible ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    });
    animation.start();
    
    return () => animation.stop();
  }, [modalVisible,opacity]);

  return (
    <View>
      <Pressable
        ref={refModal}
        style={styles.inputContainer}
        onPress={() => setModalVisible(!modalVisible)}
      >
        <Image
          style={styles.iconInput}
          source={require("@/assets/house.png")}
        />
        <TextInput
          style={styles.textInput}
          pointerEvents="none"
          aria-disabled={true}
          editable={false}
          value={value}
          placeholder="Home type"
          placeholderTextColor="#A3A2A9"
        />
        <Rotate visible={modalVisible}>
          <Image
            style={styles.iconArrowDown}
            source={require("@/assets/arrow-down.png")}
          />
        </Rotate>
      </Pressable>
      {modalVisible ? (
        <Animated.View style={[styles.modal, { opacity }]}>
          <ScrollView
            style={{ height: 128, overflow: "scroll" }}
            nestedScrollEnabled={true}
          >
            {list.map((item, index) => (
              <Pressable
                key={index}
                style={[
                  styles.itemList,
                  value === item.title ? styles.activeItemList : null,
                ]}
                onPress={() => select(item.title)}
              >
                <View style={styles.iconArrowDown}></View>
                <Text>{item.title}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  modal: {
    // position: "absolute",
    // width: "100%",
    top: 0,
    right: 0,
    backgroundColor: "#fff",
    // marginLeft: 36,
    // borderRadius: 8,
    // elevation: 10,
  },
  itemList: {
    padding: 8,
    borderBottomColor: "#eee",
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    // margin: 6,
    // borderRadius: 8,
  },
  activeItemList: {
    backgroundColor: "#eee",
  },
  iconArrowDown: {
    width: 6,
    height: 6,
    borderRadius: "100%",
    backgroundColor: "#B8A594",
    marginLeft: 32,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    margin: 8,
    justifyContent: "flex-start",
    gap: 8,
  },
  iconInput: {
    width: 20,
    height: 20,
  },
  textInput: {
    flex: 1,
    color: "#3D3F33",
  },
  iconArrowDown: {
    width: 16,
    height: 16,
  },
});
