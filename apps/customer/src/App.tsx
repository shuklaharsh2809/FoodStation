import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const restaurants = [
  { name: 'Spice Route', eta: '24 min', cuisine: 'North Indian' },
  { name: 'Sushi Lane', eta: '31 min', cuisine: 'Japanese' },
  { name: 'Green Bowl', eta: '18 min', cuisine: 'Healthy' },
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.kicker}>Delivering to</Text>
          <Text style={styles.title}>Home</Text>
          <Text style={styles.subtitle}>Fresh food, nearby kitchens, live order tracking.</Text>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchText}>Search dishes, restaurants, cuisines</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular near you</Text>
          {restaurants.map((restaurant) => (
            <View style={styles.card} key={restaurant.name}>
              <View style={styles.thumbnail} />
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{restaurant.name}</Text>
                <Text style={styles.cardMeta}>{restaurant.cuisine}</Text>
              </View>
              <Text style={styles.eta}>{restaurant.eta}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#fffaf2',
    flex: 1,
  },
  container: {
    gap: 22,
    padding: 20,
  },
  header: {
    gap: 6,
    paddingTop: 12,
  },
  kicker: {
    color: '#786a55',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    color: '#191612',
    fontSize: 34,
    fontWeight: '800',
  },
  subtitle: {
    color: '#6c6254',
    fontSize: 16,
    lineHeight: 22,
  },
  searchBox: {
    backgroundColor: '#ffffff',
    borderColor: '#eadfce',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  searchText: {
    color: '#8a8174',
    fontSize: 15,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    color: '#191612',
    fontSize: 20,
    fontWeight: '800',
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#eadfce',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    padding: 12,
  },
  thumbnail: {
    backgroundColor: '#ff7f50',
    borderRadius: 8,
    height: 58,
    width: 58,
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    color: '#191612',
    fontSize: 17,
    fontWeight: '800',
  },
  cardMeta: {
    color: '#73695c',
  },
  eta: {
    color: '#1f7a4d',
    fontWeight: '800',
  },
});
