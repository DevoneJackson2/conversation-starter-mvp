import backgroundImage from "@/assets/images/app-background.jpg"
import DropDownMenu from "@/components/ui/drop-down-menu"
import { LANGUAGES } from "@/constants/languages"
import { LESSONS } from "@/constants/lessons"
import React, { useState } from 'react'
import { ImageBackground, Platform, ScrollView, StyleSheet, View } from 'react-native'
import { SafeAreaView } from "react-native-safe-area-context"

const index = () => {
  const [language, SetLanguage] = useState();
  const [lesson, SetLesson] = useState();
  const [enabled, SetEnabled] = useState(true);

  const Container = Platform.OS === "web" ? ScrollView : SafeAreaView;
  return (
    <ImageBackground style={styles.image} source={backgroundImage}>
      <Container>
        <View>
          <DropDownMenu data={LANGUAGES} onSelect={SetLanguage} placeholder={"Select your language"} enabled={enabled}/>
          <DropDownMenu data={LESSONS} onSelect={SetLesson} placeholder={"Select your lesson"} enabled={enabled}/>
        </View>
      </Container>
    </ImageBackground>
    
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column"
  },
  image: {
    width: "100%",
    height: "100%",
    flex: 1,
    resizeMode: "cover",
    
  },
  title: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "rgb(0, 0, 0)",
    marginBottom: 120
  },
  link: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    textDecorationLine: "underline",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    padding: 4
  },
  button: {
    height: 60,
    borderRadius: 20,
    backgroundColor: "rgb(0, 0, 128)",
    justifyContent: "center",
    padding: 6
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    textDecorationLine: "underline",
    padding: 10
  }
})
export default index