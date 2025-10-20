import React, { useState, useRef } from "react";
import {
  View,
  StatusBar,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
  StyleSheet,
} from "react-native";
import Header from "./components/Header";
import Button from "./components/Button";
import Separator from "./components/Separator";
import List from "./screens/List";
import Article from "./screens/Article";

const { width } = Dimensions.get("window");

export default function App() {
  const [page, setPage] = useState("list");
  const [drawerVisible, setDrawerVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(-width)).current;

  const openDrawer = () => {
    setDrawerVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(slideAnim, {
      toValue: -width,
      duration: 250,
      useNativeDriver: true,
    }).start(() => setDrawerVisible(false));
  };

  const changePage = (pageName) => {
    setPage(pageName);
    closeDrawer();
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <StatusBar backgroundColor="#AA0002" barStyle="light-content" />
      <Header onMenuPress={openDrawer} />

      <View style={{ flex: 1 }}>
        {page === "list" ? <List /> : <Article />}
      </View>

      {drawerVisible && (
        <>
          <TouchableWithoutFeedback onPress={closeDrawer}>
            <View style={styles.transparentArea} />
          </TouchableWithoutFeedback>

          <Animated.View
            style={[
              styles.drawer,
              { transform: [{ translateX: slideAnim }] },
            ]}
          >
            <Button text="List" onPress={() => changePage("list")} />
            <Separator height={20} />
            <Button text="Article" onPress={() => changePage("article")} />
            <Separator height={20} />
            <Button text="Close" onPress={closeDrawer} />
          </Animated.View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  drawer: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: width * 0.7,
    backgroundColor: "#222",
    padding: 30,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
  },
  transparentArea: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
  },
});