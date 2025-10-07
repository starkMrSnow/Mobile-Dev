import React from 'react';
import { ImageBackground, StyleSheet, View, Image, Text} from 'react-native';

function WelcomeScreen(props) {
    return (
        <ImageBackground
            style = {styles.background}
            source={require("../assets/background.jpeg")}
            >
                <View style = {styles.logoContainer}>
                  <Image style = {styles.logo} source={require("../assets/favicon.png")}/> 
                   <Text>Sell what you dont need</Text>
                </View>
                
                <View style={styles.loginButton}> </View>
                <View style={styles.registerButton}> </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: "flex-end",
    },
    loginButton: {
        width: "100%",
        height: 70,
        backgroundColor: "#fc5c65",
    },
    registerButton: {
        width: "100%",
        height: 70,
        backgroundColor: "#9acf1eff",
    },
    logo: {
        width: 100,
        height: 100,
    },
    logoContainer: {
        position: "absolute",
        top: 70,
        alignSelf: "center",
    }

})

export default WelcomeScreen;