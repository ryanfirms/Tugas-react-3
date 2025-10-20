import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet, StatusBar, Platform } from "react-native";

const Header = ({ onMenuPress }) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity 
        onPress={onMenuPress}
        style={styles.menuButton}
        activeOpacity={0.7}
      >
        <Image
          source={require("../assets/menu.png")} 
          style={styles.menuIcon}
        />
      </TouchableOpacity>
      
      <View style={styles.iconsContainer}>
        <TouchableOpacity style={styles.iconButton}>
          <Image
            source={require("../assets/facebook.png")}  
            style={styles.icons}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Image
            source={require("../assets/youtube.png")} 
            style={styles.icons}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Image
            source={require("../assets/twitter.png")}  
            style={styles.icons}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Image
            source={require("../assets/search.png")}  
            style={styles.icons}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({ 
  header: {
    backgroundColor: "#AA0002", 
    flexDirection: "row",
    justifyContent: "space-between", 
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    // Tambahkan jarak aman dari status bar
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 8 : 50,
  },
  menuButton: {
    padding: 8,
    borderRadius: 4,
  },
  menuIcon: {
    width: 22,
    height: 22,
    tintColor: '#fff'
  },
  iconsContainer: {
    flexDirection: "row", 
    alignItems: "center",
  },
  iconButton: {
    padding: 6,
    marginHorizontal: 3,
    borderRadius: 4,
  },
  icons: {
    width: 22,
    height: 22,
    resizeMode: "contain",
    tintColor: '#fff'
  },
});

export default Header;
