import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Tabs } from "expo-router";

export default function RootLayout() {

    const Tab = createBottomTabNavigator();

  return (
    <Tabs
        screenOptions={{
            tabBarShowLabel: false,
            tabBarItemStyle: {
                width: '100%',
                height: '100%',
                justifyContent: 'center',
                alignItems: 'center',
            },
            tabBarStyle: {
                backgroundColor: '#0F0D23',
                borderRadius: 50,
                marginHorizontal: 20,
                marginBottom: 36,
                height: 52,
                position: 'absolute',
                overflow: 'hidden',
                borderWidth: 1,
                borderColor: '#0f0d23'
            }
        }}
    >
        <Tabs.Screen 
            name="index"
            options={{
                headerShown: false,
                title: 'Home',
            }}
        />
        <Tabs.Screen 
            name="log"
            options={{
                headerShown: false,
                title: 'Log',
            }}
        />
    </Tabs>
  );
}
