import { Link } from "expo-router";
import { View } from "react-native";

export default function Index() {
  
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Link href={'/signin'}>To sign in</Link>
      <Link href={'/log'}>To log</Link>
      <Link href={'/welcome'}>To Welcome</Link>
    </View>
  );
}
