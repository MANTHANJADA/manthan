import { MaterialIcons } from "@expo/vector-icons"; // or 'react-native-vector-icons/MaterialIcons'
import React, { useEffect, useRef } from "react";
import {
    Animated,
    StyleSheet,
    Text,
    View
} from "react-native";

export default function Loader({ isLoading, loadingText, error, styleProps, loadingControls } : any) {
  const spinAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isLoading && !error) {
      Animated.loop(
        Animated.timing(spinAnim, {
          toValue: 1,
          duration: 1800,
          useNativeDriver: true,
        })
      ).start();
    } else {
      spinAnim.stopAnimation();
    }
  }, [isLoading, error]);

  const rotate = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  if (!isLoading) return null;

  return (
    <View style={[styles.backdrop, styleProps]}>
      {error ? (
        <MaterialIcons name="error-outline" size={50} color="#FFA000" />
      ) : (
        <Animated.View style={[styles.loaderBox, { transform: [{ rotate }] }]}>
          <View style={styles.loaderInner}></View>
        </Animated.View>
      )}

      {loadingText && (
        <Text style={styles.loadingText}>{loadingText.toLowerCase()}</Text>
      )}

      {loadingControls && (
        <View style={styles.controlsContainer}>
          {loadingControls}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
    padding: 20,
  },
  loaderBox: {
    width: 50,
    height: 50,
    borderRadius: 10,
    borderWidth: 4,
    borderColor: "#0088EA",
    borderRightColor: "transparent",
    marginBottom: 20,
  },
  loaderInner: {
    width: "100%",
    height: "100%",
  },
  loadingText: {
    fontSize: 18,
    textAlign: "center",
    color: "#333",
    fontFamily: "Poppins-Regular", // make sure to load it using `expo-font` or similar
    marginTop: 10,
  },
  controlsContainer: {
    marginTop: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
});
