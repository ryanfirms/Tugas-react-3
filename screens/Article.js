import React, { useState } from 'react';
import { 
  ScrollView, 
  Image, 
  View, 
  Text, 
  Modal,
  StyleSheet 
} from "react-native";
import Separator from "../components/Separator";
import Button from "../components/Button";

const Article = () => {
  const [modalVisible, setModalVisible] = useState(false);

  const buttonHandler = () => {
    setModalVisible(true);
  };

  return (
    <ScrollView>
      <Image
        source={{
          uri: "https://smb.telkomuniversity.ac.id/wp-content/uploads/2025/01/Banner-TUS.jpg",
        }}
        style={styles.logo}
      />

      <View style={styles.titleView}>
        <Text style={styles.title}>
          Telkom University Jakarta
        </Text>
      </View>

      <View style={styles.content}>
        <Image
          source={{
            uri: "https://smb.telkomuniversity.ac.id/wp-content/uploads/2023/07/Mahasiswa-Baru.jpg",
          }}
          style={styles.mainImage}
        />

        <Separator height={10} />

        <Text>
          <Text style={{ fontWeight: "bold" }}>Surabaya, September 2024</Text> - 
          Telkom University saat ini membuka kampus di Jakarta. Dengan menggunakan kurikulum yang sama seperti kampus utama menjadikan 
          Telkom University Jakarta memiliki kualitas yang terakreditasi Unggul dari BAN-PT. Lokasi Kampus Jakarta sendiri terbagi menjadi 3 
          (tiga) lokasi, yaitu:
        </Text>

        <Separator height={20} />

        <Button text="Share" onPress={buttonHandler} />
      </View>

      {/* Modal untuk Share */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Share Article</Text>
            <Text style={styles.modalText}>
              Artikel "Telkom University Jakarta" siap untuk dibagikan!
            </Text>
            <Separator height={20} />
            <Button text="Close" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  logo: {
    height: 100,
    resizeMode: "contain",
    marginVertical: 15,
  },
  titleView: {
    paddingHorizontal: 15,
    paddingVertical: 20,
    backgroundColor: "#eeeeee",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
  },
  mainImage: {
    height: 220,
    resizeMode: "cover",
    borderRadius: 10,
  },
  content: {
    padding: 15,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 25,
    width: "85%",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#AA0002",
    marginBottom: 15,
    textAlign: "center",
  },
  modalText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    lineHeight: 22,
  },
});

export default Article;