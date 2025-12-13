import React, { useRef, useState } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Dimensions,
  StatusBar,
} from "react-native";
import { Video } from "expo-av";

const { width, height } = Dimensions.get("window");

const STREAMS = [
  {
    label: "Stream 1",
    uri: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
  },
  {
    label: "Stream 2",
    uri: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
  },
];

export default function VideoPlayerScreen() {
  const videoRef = useRef(null);
  const [status, setStatus] = useState({});
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentStream, setCurrentStream] = useState(STREAMS[0]);


  const togglePlay = () => {
    status.isPlaying
      ? videoRef.current.pauseAsync()
      : videoRef.current.playAsync();
  };


  const seekBy = async (seconds) => {
    if (!status.positionMillis) return;
    await videoRef.current.setPositionAsync(
      status.positionMillis + seconds * 1000
    );
  };


  const toggleMute = async () => {
    await videoRef.current.setIsMutedAsync(!isMuted);
    setIsMuted(!isMuted);
  };


  const toggleFullscreen = () => {
    StatusBar.setHidden(!isFullscreen);
    setIsFullscreen(!isFullscreen);
  };


  const switchStream = async (stream) => {
    setCurrentStream(stream);
    await videoRef.current.stopAsync();
    await videoRef.current.loadAsync(
      { uri: stream.uri },
      { shouldPlay: true }
    );
  };

  return (
    <View style={styles.container}>
      <View style={isFullscreen ? styles.fullscreenVideo : styles.videoWrapper}>
        <Video
          ref={videoRef}
          style={StyleSheet.absoluteFill}
          source={{ uri: currentStream.uri }}
          resizeMode="contain"
          shouldPlay
          isMuted={isMuted}
          onPlaybackStatusUpdate={(s) => setStatus(s)}
        />


      
      </View>
  <View style={{...styles.overlay, paddingBottom:isFullscreen? 1 : 10}}>
          <View style={styles.controls}>
            <ControlButton title="⏪ 10s" onPress={() => seekBy(-10)} />
            <ControlButton
              title={status.isPlaying ? "⏸ Pause" : "▶ Play"}
              onPress={togglePlay}
            />
            <ControlButton title="⏩ 10s" onPress={() => seekBy(10)} />
          </View>

          <View style={styles.controls}>
            <ControlButton
              title={isMuted ? "🔊 Unmute" : "🔇 Mute"}
              onPress={toggleMute}
            />
            <ControlButton
              title={isFullscreen ? "❌ Exit Full" : "⛶ Full"}
              onPress={toggleFullscreen}
            />
          </View>
        </View>

      {!isFullscreen && (
        <View style={styles.streams}>
          {STREAMS.map((stream) => (
            <ControlButton
              key={stream.label}
              title={stream.label}
              onPress={() => switchStream(stream)}
            />
          ))}
        </View>
      )}
    </View>
  );
}


const ControlButton = ({ title, onPress }) => (
  <TouchableOpacity style={styles.btn} onPress={onPress}>
    <Text style={styles.btnText}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
  videoWrapper: {
    width: "100%",
    height: 260,
    backgroundColor: "#000",
  },
  fullscreenVideo: {
    position: "absolute",
    width,
    height,
    top: 0,
    left: 0,
    zIndex: 999,
    backgroundColor: "#000",
  },
  overlay: {
    // ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
    paddingBottom: 10,
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },
  streams: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 8,
  },
  btnText: {
    color: "#fff",
    fontSize: 14,
  },
});
