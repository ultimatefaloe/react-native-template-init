import { createNativeStackNavigator } from "@react-navigation/native-stack"

import HomeScreen from "@/features/home/screens/HomeScreen"
import type { HomeScreenParamList } from "./navigationTypes"

const Stack = createNativeStackNavigator<HomeScreenParamList>()

/**
 * This is the main navigator for the demo screens with a bottom tab bar.
 * Each tab is a stack navigator with its own set of screens.
 *
 * More info: https://reactnavigation.org/docs/bottom-tab-navigator/
 * @returns {JSX.Element} The rendered `DemoNavigator`.
 */
export function HomeNavigation() {
  const business_name = "Ashlad"
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
         title: `Welcome back to ${business_name}`,
        }}
      />
    </Stack.Navigator>
  )
}
