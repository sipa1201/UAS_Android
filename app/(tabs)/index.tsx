import { FlatList, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Asumsi Anda memiliki komponen Themed ini dari template Expo
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

// --- DATA DUMMY ---
const QUICK_ACTIONS = [
  { id: '1', title: 'visualisasi', icon: '📊' },
  { id: '2', title: 'form', icon: '📝' },
  
];

const LATEST_NEWS = [
  {
    id: '1',
    title: 'Jadwal Pencairan PKH & BPNT Bulan Ini',
    excerpt: 'Pemerintah telah mengumumkan jadwal resmi pencairan bantuan sosial...',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649414?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'Cara Verifikasi dan Validasi Data DTKS',
    excerpt: 'Pastikan data Anda di DTKS valid untuk menerima bantuan tepat sasaran.',
    image: 'https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?q=80&w=2070&auto=format&fit=crop',
  },
];

export default function HomeScreen() {
  return (
    // PERBAIKAN 1: Gunakan SafeAreaView sebagai pembungkus utama
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <ThemedView style={styles.header}>
          <ThemedText type="title">Info Kesejahteraan</ThemedText>
          <ThemedText type="subtitle">Selamat datang! Cari informasi bantuan sosial di sini.</ThemedText>
        </ThemedView>

        {/* Bagian Menu Aksi Cepat */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>Akses Cepat</ThemedText>
          <View style={styles.quickActionsContainer}>
            {QUICK_ACTIONS.map((action) => (
              <TouchableOpacity key={action.id} style={styles.actionCard}>
                <Text style={styles.actionIcon}>{action.icon}</Text>
                {/* PERBAIKAN 2: Gunakan <Text> biasa agar warna bisa diatur manual */}
                <Text style={styles.actionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Bagian Informasi Terbaru */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>Informasi Terbaru</ThemedText>
          <FlatList
            data={LATEST_NEWS}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.newsCard}>
                <Image source={{ uri: item.image }} style={styles.newsImage} />
                <View style={styles.newsContent}>
                  {/* PERBAIKAN 2: Gunakan <Text> biasa agar warna bisa diatur manual */}
                  <Text style={styles.newsTitle}>{item.title}</Text>
                  <Text style={styles.newsExcerpt}>{item.excerpt}</Text>
                </View>
              </TouchableOpacity>
            )}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Style baru untuk SafeAreaView
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
    paddingTop:5,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20, // Beri sedikit padding atas
    paddingBottom: 20,
    backgroundColor: '#007bff',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 25, // Beri jarak lebih antar section
    paddingBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 15,
    color:'black',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  actionCard: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '48%',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  actionIcon: {
    fontSize: 30,
    marginBottom: 8,
  },
  // Style baru untuk teks di dalam kartu
  actionText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#333333', // Warna teks gelap agar selalu terbaca
    fontWeight: '500',
  },
  newsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    overflow: 'hidden',
  },
  newsImage: {
    width: '100%',
    height: 150,
  },
  newsContent: {
    padding: 15,
  },
  // Style baru untuk teks di dalam kartu
  newsTitle: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: 'bold',
    color: '#000000', // Warna teks hitam
  },
  newsExcerpt: {
    fontSize: 14,
    color: '#666666', // Warna teks abu-abu gelap
  },
});