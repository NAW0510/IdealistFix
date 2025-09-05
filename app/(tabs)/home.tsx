import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// --- Komponen-komponen Kecil ---

const Header = () => (
  <View style={styles.headerContainer}>
    <View>
      <Text style={styles.headerTitle}>Halo, Jane! 🙌</Text>
      <Text style={styles.headerSubtitle}>Siap untuk hari yang penuh rasa?</Text>
    </View>
    <TouchableOpacity style={styles.notificationButton}>
      <Feather name="bell" size={24} color="#333" />
    </TouchableOpacity>
  </View>
);

const RekomendasiCard = () => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>Rekomendasi menu hari ini 🧑‍🍳</Text>
    <View style={styles.rekomendasiContent}>
      <Image 
        source={{ uri: 'https://i.ibb.co/L5hJ9fR/sopayam.jpg' }} // Ganti dengan gambar Anda
        style={styles.rekomendasiImage} 
      />
      <View style={styles.rekomendasiTextContainer}>
        <Text style={styles.rekomendasiTitle}>Sop Ayam 🍲</Text>
        <Text style={styles.rekomendasiDesc}>Menggunakan ayam, wortel, dan kentang dari inventaris Anda.</Text>
        <TouchableOpacity style={styles.resepButton}>
          <Text style={styles.resepButtonText}>Lihat Resep</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const InventarisCard = () => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>Inventaris 📓</Text>
    <View style={styles.contentRow}>
      <View style={[styles.infoBox, styles.expiringBox]}>
        <View style={styles.infoBoxTitleRow}>
          <Text>⏳</Text>
          <Text style={styles.infoBoxTitle}>Segera Kedaluwarsa</Text>
        </View>
        <Text style={styles.infoBoxContent}>1 bahan</Text>
        <Text style={styles.ingredientIcon}>🍗</Text>
      </View>
      <View style={[styles.infoBox, styles.summaryBox]}>
        <View style={styles.infoBoxTitleRow}>
          <Text>🗃️</Text>
          <Text style={styles.infoBoxTitle}>Ringkasan Inventaris</Text>
        </View>
        <Text style={styles.infoBoxContent}>Anda memiliki 24 bahan di Inventaris</Text>
      </View>
    </View>
  </View>
);

const ResepFavoritSection = () => (
  <View style={styles.favoritContainer}>
    <Text style={styles.cardTitle}>Resep Favorit Anda 😍</Text>
    <View style={styles.contentRow}>
      <View style={styles.favoritCard}>
        <Image 
          source={{ uri: 'https://i.ibb.co/qY50DGV/cahkangkung.jpg' }} // Ganti dengan gambar Anda
          style={styles.favoritImage} 
        />
        <Text style={styles.favoritTitle}>Cah Kangkung</Text>
        <Text style={styles.favoritSubtitle}>dimasak 7x</Text>
      </View>
      <View style={styles.favoritCard}>
        <Image 
          source={{ uri: 'https://i.ibb.co/z5wLhL4/sotobetawi.jpg' }} // Ganti dengan gambar Anda
          style={styles.favoritImage} 
        />
        <Text style={styles.favoritTitle}>Soto Betawi Daging</Text>
        <Text style={styles.favoritSubtitle}>dimasak 5x</Text>
      </View>
    </View>
  </View>
);

const PelacakanDietCard = () => (
  <LinearGradient
    colors={['#E4F4E8', '#D6F0DB']}
    style={styles.dietCard}
  >
    <Text style={styles.cardTitle}>Pelacakan Diet 🍴</Text>
    <Text style={styles.dietSubtitle}>Anda berhasil mengikuti diet</Text>
    <Text style={styles.dietHighlight}>Rendah kalori selama</Text>
    <Text style={styles.dietDays}>🔥 5 Hari</Text>
    <Text style={styles.dietStreak}>berturut-turut! 🤸</Text>
  </LinearGradient>
);


// --- Komponen Utama Halaman Beranda ---

const BerandaScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Header />
        <RekomendasiCard />
        <InventarisCard />
        <ResepFavoritSection />
        <PelacakanDietCard />
      </ScrollView>
    </SafeAreaView>
  );
};

// --- Stylesheet ---

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F4F3',
  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  notificationButton: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 99, // Lingkaran
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  rekomendasiContent: {
    flexDirection: 'row',
  },
  rekomendasiImage: {
    width: 100,
    height: 100,
    borderRadius: 16,
  },
  rekomendasiTextContainer: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'space-between',
  },
  rekomendasiTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  rekomendasiDesc: {
    fontSize: 12,
    color: '#666',
    marginVertical: 4,
  },
  resepButton: {
    backgroundColor: '#F0F4F3',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#E0E0E0'
  },
  resepButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  contentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoBox: {
    flex: 1,
    borderRadius: 14,
    padding: 12,
  },
  expiringBox: {
    backgroundColor: '#F9EEDA',
    marginRight: 8,
  },
  summaryBox: {
    backgroundColor: '#E4F4E8',
    marginLeft: 8,
  },
  infoBoxTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoBoxTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#606060',
    marginLeft: 6,
  },
  infoBoxContent: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 4,
  },
  ingredientIcon: {
    fontSize: 32,
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  favoritContainer: {
    marginBottom: 20,
  },
  favoritCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 10,
    marginHorizontal: 5,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  favoritImage: {
    width: '100%',
    height: 100,
    borderRadius: 16,
    marginBottom: 8,
  },
  favoritTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  favoritSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  dietCard: {
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  dietSubtitle: {
    fontSize: 14,
    color: '#4A5568',
  },
  dietHighlight: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
    marginTop: 2,
  },
  dietDays: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#2D3748',
    marginVertical: 8,
  },
  dietStreak: {
    fontSize: 14,
    color: '#4A5568',
  },
});

export default BerandaScreen;