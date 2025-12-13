import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import './notificationConfic'
import WebViewScreen from './src/webViewScreen';
import VideoPlayerScreen from './src/VideoPlayerScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="WebViewPage" 
          component={WebViewScreen} 
          options={{ title: "WebView + Notifications" }}
        />
        <Stack.Screen 
          name="VideoPlayerPage" 
          component={VideoPlayerScreen} 
          options={{ title: "HLS Video Player" }}
        />
      </Stack.Navigator>

      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
