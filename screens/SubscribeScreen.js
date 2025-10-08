import * as React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  Pressable,
  Alert
} from "react-native";
import { useState } from "react";
import { validateEmail } from "../utils";
const SubscribeScreen = () => {
  const [email, setEmail] = useState("");
  const [isEmailValid, setIsEmailValid] = useState(false);

  const handleEmailChange = (text) => {
    setEmail(text);
    setIsEmailValid(validateEmail(text));
  };
  const handleSubscribe = () => {
    Alert.alert("Thanks for subscribing, stay tuned!");
  };
  return (
    <View style={styles.container}>
      <View style={styles.lemonPosition}>
        <Image
          source={require("../assets/little-lemon-logo-grey.png")}
          style={styles.lemonImage}
        />
        <Text style={styles.paragraph}>
          Subscribe to our newsletter for our latest delicious recipes!
        </Text>
      </View>
      <View style={styles.inputStyle}>
        <TextInput
          placeholder="Type your email"
          value={email}
          onChangeText={handleEmailChange}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>
      <View style={styles.buttonPosition}>
        <Pressable
          style={[styles.buttonNews, !isEmailValid && styles.buttonDisabled,]}
          onPress={handleSubscribe}
          disabled={!isEmailValid}
        >
          <Text style={styles.buttonText}>Subscribe</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 30,
  },
  lemonPosition: {
    alignItems: "center",
  },
  lemonImage: {
    width: 100,
    height: 190,
    resizeMode: "contain",
  },
  paragraph: {
    fontSize: 17,
    textAlign: "center",
  },
  inputStyle: {
    borderWidth: 2,
    paddingHorizontal: 5,
    marginVertical: 20,
    borderRadius: 5,
    borderColor: "gray",
  },
  buttonPosition: {
    width: "100%",
    alignItems: "center",
  },
  buttonNews: {
    backgroundColor: "#495e57",
    width: "100%",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 17,
    color: "white",
  },
  buttonDisabled: {
    backgroundColor: "#BDBDBD", 
  },
});
export default SubscribeScreen;
