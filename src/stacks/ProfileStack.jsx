import { createStackNavigator } from '@react-navigation/stack';
import Profile from '../screens/profile/Profile';
const Stack = createStackNavigator();

const ProfileStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProfileScreen" component={Profile} />
    </Stack.Navigator>
  );
}
export default ProfileStack;