import  { useState } from "react";
import Fuse from 'fuse.js';
import {
  ClickOutsideProvider,
} from "react-native-click-outside";
import {
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import Filter from "@/components/Filter";
import HouseCard from "@/components/HouseCard";
import Header from "@/components/Header";

export default function Explore() {
  const housesList = [
    {
      id:'0',
      price: 84200,
      location: "8502 Rd. Inglewood, Damascus 98380",
      bedrooms: 4,
      bathrooms: 3,
      sqft:2135,
      img:require("@/assets/Rectangle 4506.png"),
      type: 'Single-Family Detached'
    },
    {
      id:'1',
      price: 84200,
      location: "8502 Rd. Inglewood, California 98380",
      bedrooms: 4,
      bathrooms: 3,
      sqft:2135,
      img:require("@/assets/Rectangle 4506.png"),
      type: 'Duplex'
    },
    {
      id:'2',
      price: 84200,
      location: "8502 Rd. Inglewood, Aleppo",
      bedrooms: 4,
      bathrooms: 3,
      sqft:2135,
      img:require("@/assets/Rectangle 4506.png"),
      type: 'Apartment'
    },
    {
      id:'3',
      price: 84200,
      location: "8502 Rd. Inglewood, New Yurk",
      bedrooms: 4,
      bathrooms: 3,
      sqft:2135,
      img:require("@/assets/Rectangle 4506.png"),
      type: 'Apartment'
    },
    {
      id:'4',
      price: 84200,
      location: "8502 Rd. Inglewood, California 98380",
      bedrooms: 4,
      bathrooms: 3,
      sqft:2135,
      img:require("@/assets/Rectangle 4506.png"),
      type: 'Family House'
    },
  ]

  const [filterdList,setFilterdList] = useState([])

  const options = {
    includeScore: true, 
    threshold: 0.4,   

    keys: [
      { name: 'location', weight: 0.7 },
    ]
  };

  const search = (houseType,address) => {
    houseType = houseType.toLocaleLowerCase()
    address = address.toLocaleLowerCase().trim()

    const filteredListStageOne = housesList.filter((house,index) => {
      return houseType && address && house.location.toLocaleLowerCase().includes(address) && house.type.toLocaleLowerCase().includes(houseType)
    })

    const fuse = new Fuse(filteredListStageOne, options);
    console.log(fuse.search(address))
    setFilterdList(fuse.search(address).map(result => result.item));
  }

  return (
    <ClickOutsideProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <Header title={'Explore'}/>

          <ScrollView style={{width: "100%", padding:20}}>
          <Filter  search={search}/>

          <View>
            <Text style={styles.searchResult}>Search results ({filterdList.length})</Text>
            {
              filterdList.map((house,index) => (
                <HouseCard house={house} index={index} />
              ))
            }
          </View>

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
});
