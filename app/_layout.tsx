import { Colors } from "@/constants/theme";
import { Stack } from 'expo-router';
import { Appearance } from 'react-native';

export default function RootLayout() {
  const colorScheme = Appearance.getColorScheme();
  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;

  return (
      //This defines the layout for the "index" page in my app which is where everything will be happening
      <Stack >
        <Stack.Screen name="index" options={{ 
          headerShown: true, 
          title: "Conversation Starter MVP" , 
          headerTitle: "Conversation Starter MVP", 
          headerStyle : {
            backgroundColor: theme.headerBackground
          }, 
          headerTintColor: theme.text, 
          headerShadowVisible: false }} />
      </Stack>
   
  );
}
