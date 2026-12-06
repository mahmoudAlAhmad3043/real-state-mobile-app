import {
  ClickOutsideProvider,
} from "react-native-click-outside";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import Header from "@/components/Header";
import {useNavigation} from '@react-navigation/native';

export default function Home() {
    const navigation = useNavigation()

  return (
    <ClickOutsideProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <Header title={'Home'} />

          <ScrollView style={{width: "100%", padding:20}}>
          <Pressable style={styles.homeBtn} onPress={() => navigation.navigate('Explore')}>
            <Text style={{color: '#fff'}}>Go to Explore</Text>
          </Pressable>

        </ScrollView>


        </SafeAreaView>
      </SafeAreaProvider>
    </ClickOutsideProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "start",
    alignItems: "start",
    // paddingLeft: 20,
    // paddingRight: 20,
    backgroundColor: "#F9F9F9",
  },
  searchResult: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3D3F33',
    marginTop: 16
  },
  homeBtn:{
    backgroundColor: '#ec3030',
    width: 'fit-content',
    padding: 8,
    borderRadius: 6,
    boxShadow: "0px 0px 4px 1px rgba(0, 0, 0, 0.2)",
  }
});
