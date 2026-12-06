import {createStaticNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Explore from '@/pages/Explore';
import Home from '@/pages/Home';

const RootStack = createNativeStackNavigator({
  screens: {
    Home: {
      screen: Home,
      options: {headerShown: false, animation:'slide_from_right'},
    },
    Explore: {
      screen: Explore,
      options: {headerShown: false,animation:'slide_from_right'},
    }
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}