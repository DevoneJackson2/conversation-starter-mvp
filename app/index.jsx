import backgroundImage from "@/assets/images/app-background.jpg"
import DropDownMenu from "@/components/ui/drop-down-menu"
import { LANGUAGES } from "@/constants/languages"
import { LESSONS } from "@/constants/lessons"
import React, { useState } from 'react'
import { Button, ImageBackground, Platform, ScrollView, StyleSheet, View } from 'react-native'
import { SafeAreaView } from "react-native-safe-area-context"

const index = () => {
  const [language, SetLanguage] = useState();
  const [lesson, SetLesson] = useState();
  const [enabled, SetEnabled] = useState(true);
  const [buttonDisabled, SetButtonDisabled] = useState(false);
  const [dialogue, SetDialogue] = useState([])


  //SafeAreaView makes scrolling easier but it might not work properly on the web.
  //Separating the usage based on operating system works better
  const Container = Platform.OS === "web" ? ScrollView : SafeAreaView;
  
  return (
    <ImageBackground style={styles.image} source={backgroundImage}>
      <Container>
        <View>
          <DropDownMenu data={LANGUAGES} onSelect={SetLanguage} placeholder={"Select your language"} enabled={enabled}/>
          <DropDownMenu data={LESSONS} onSelect={SetLesson} placeholder={"Select your lesson"} enabled={enabled}/>
          <Button title="Confirm" disabled={buttonDisabled} color="#ff0000" onPress={() => StartLesson(lesson, language, SetEnabled, SetButtonDisabled)}/>
        </View>
        <View>

        </View>
      </Container>
    </ImageBackground>
    
  )
}


//function to start the lesson
//will not start unless both lesson and language have been selected
function StartLesson(lesson, language, SetEnabled, SetButtonDisabled){
if(!lesson || !language)
  return;


//disables the UI to not interrupt the lesson
console.log("Pressed");
SetEnabled(false);
SetButtonDisabled(true);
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
  
})
export default index