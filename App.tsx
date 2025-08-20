/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import "./global.css"
import { StatusBar, useColorScheme, View ,Text,ScrollView} from 'react-native';
import { SafeAreaProvider,SafeAreaView  } from 'react-native-safe-area-context';
import Homepage from "./src/screens/homepage/Homepage";
import TabStack from "./src/stacks/TabStack";
import { NavigationContainer } from "@react-navigation/native";
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider className="flex-1">
      <SafeAreaView className="flex-1">
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <NavigationContainer>
            <TabStack/>
          </NavigationContainer>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}


export default App;
