import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
  Platform,
  Linking,
} from 'react-native';
import { WebView } from 'react-native-webview';
import * as Notifications from 'expo-notifications';

export default function WebViewScreen({ navigation }) {

  useEffect(() => {
    const subscription =
      Notifications.addNotificationResponseReceivedListener(() => {
        navigation.navigate("VideoPlayerPage");
      });

    return () => subscription.remove();
  }, []);


  const checkNotificationPermission = async (onGranted) => {
    const { status } = await Notifications.getPermissionsAsync();


    if (status !== 'granted' && status !== 'provisional') {
      Alert.alert(
        "Permission Required",
        "Notification permission is off. Please enable it in settings.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Open Settings",
            onPress: () => {
              if (Platform.OS === 'ios') {
                Linking.openURL('app-settings:');
              } else {
                Linking.openSettings();
              }
            },
          },
        ]
      );
      return;
    }

    onGranted();
  };

  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{ uri: 'https://houseofedtech.in/' }}
        style={{ flex: 1 }}
      />

      <View style={styles.btnContainer}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

       
          <TouchableOpacity
            onPress={() =>
              checkNotificationPermission(async () => {
                await Notifications.scheduleNotificationAsync({
                  content: {
                    title: "Hello!",
                    body: "This is Notification A",
                  },
                  trigger: { seconds: 2 },
                });
              })
            }
            style={styles.btn}
          >
            <Text style={styles.textStyle}>Notify A</Text>
          </TouchableOpacity>

      
          <TouchableOpacity
            onPress={() =>
              checkNotificationPermission(async () => {
                await Notifications.scheduleNotificationAsync({
                  content: {
                    title: "Watch Video",
                    body: "Tap to watch HLS Video",
                  },
                  trigger: { seconds: 1 },
                });
              })
            }
            style={styles.btn}
          >
            <Text style={styles.textStyle}>Watch Video</Text>
          </TouchableOpacity>

        </View>


        <TouchableOpacity
          onPress={() => navigation.navigate("VideoPlayerPage")}
          style={[styles.btn, { width: '100%' }]}
        >
          <Text style={styles.textStyle}>Go to HLS Video</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  btnContainer: {
    padding: 14,
    gap: 10,
    backgroundColor: "#000",
    marginBottom: 30,
  },
  btn: {
    backgroundColor: 'white',
    width: '45%',
    alignSelf: 'center',
    padding: 10,
    borderRadius: 20,
  },
  textStyle: {
    color: '#000',
    fontSize: 14,
    textAlign: 'center',
  },
});
