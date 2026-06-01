import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AdminScreen from "../../screens/AdminScreen";
import HomeScreen from "../HomeScreen";

import {
  LoginScreen, 
  RegisterScreen,
} from "../../screens/Index";

const stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
        <stack.Navigator 
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
        >
            <stack.Screen name="Login" component={LoginScreen}/>
            <stack.Screen name="Register" component={RegisterScreen}/>
            <stack.Screen name="Admin" component={AdminScreen}/>
            <stack.Screen name="Home" component={HomeScreen}/>
        </stack.Navigator>
    </NavigationContainer>

  );
}