import { useEffect } from "react";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/loading");
    }, 0);
    
    return () => clearTimeout(timer);
  }, [router]);

  return <View style={{ flex: 1, backgroundColor: "#0F4C3A" }} />;
}

