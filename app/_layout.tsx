import { Arvo_400Regular, Arvo_700Bold } from '@expo-google-fonts/arvo';
import { Lato_400Regular, Lato_700Bold, useFonts } from '@expo-google-fonts/lato';
import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import "./globals.css";

export default function RootLayout() {

  const [loaded, error] = useFonts({
    LatoRegular: Lato_400Regular,
    LatoBold: Lato_700Bold,
    ArvoRegular: Arvo_400Regular,
    ArvoBold: Arvo_700Bold
  })

  return (
    <>
      <StatusBar hidden={false}/>
    
      <Stack >
        
        <Stack.Screen 
          name="(tabs)"
          options={{headerShown: false}}
        />
        <Stack.Screen 
          name="signin"
          options={{headerShown: false}}
        />
        <Stack.Screen 
          name="welcome"
          options={{headerShown: false}}
        />
        <Stack.Screen 
          name="signup"
          options={{headerShown: false}}
        />

      </Stack>
    </>
  );
}
