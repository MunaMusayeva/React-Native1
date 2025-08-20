import { createStackNavigator } from '@react-navigation/stack';
import Homepage from '../screens/homepage/Homepage';
import UserDetails from '../screens/homepage/UserDetails';

const Stack = createStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator
        screenOptions={{headerShown:false}}
    >
      <Stack.Screen name="HomeScreen" component={Homepage} />
      <Stack.Screen name="UserDetailsScreen" component={UserDetails} />
    </Stack.Navigator>
  );
}
export default HomeStack;