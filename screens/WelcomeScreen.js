import * as React from "react";
import { View, Image, StyleSheet, Text, TouchableOpacity, Pressable } from "react-native";

const WelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <Image
          style={styles.homePic}
          source={require("../assets/little-lemon-logo.png")}
        />
        <Text style={styles.paragraph}>
          Little Lemon, your local Mediterranean Bistro
        </Text>
      </View>

      <View style={styles.buttonPosition}>
        <Pressable style={styles.buttonNews} onPress={() => navigation.navigate('Subscribe')}>
          <Text style={styles.buttonText}>Newsletter</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 40,
    marginTop: 50,
  },
  contentContainer: {
    alignItems: "center",
    width: "100%",
  },
  homePic: {
    resizeMode: "contain",
    width: 120,
    height: 300,
  },
  paragraph: {
    fontWeight: "bold",
    marginTop: 20,
    fontSize: 22,
    textAlign: "center",
  },
  buttonPosition: {
    width: "100%",
    alignItems: "center",
  },
  buttonNews: {
    marginTop: 30,
    backgroundColor: "#495e57",
    width: "80%", 
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center", 
  },
  buttonText: {
    fontSize: 20,
    color: "white",
  },
});

export default WelcomeScreen;
