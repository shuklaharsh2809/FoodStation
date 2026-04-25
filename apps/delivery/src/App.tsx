import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const tasks = [
  { label: 'Pickup', place: 'Spice Route', time: '6 min away' },
  { label: 'Drop', place: 'Indiranagar 2nd Stage', time: '18 min route' },
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.kicker}>Online</Text>
          <Text style={styles.title}>Current delivery</Text>
          <Text style={styles.subtitle}>Order ORD-1042 is ready for pickup.</Text>
        </View>

        <View style={styles.earnings}>
          <Text style={styles.earningsLabel}>Today earnings</Text>
          <Text style={styles.earningsValue}>₹1,860</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Route</Text>
          {tasks.map((task) => (
            <View style={styles.task} key={task.label}>
              <View style={styles.marker} />
              <View style={styles.taskBody}>
                <Text style={styles.taskLabel}>{task.label}</Text>
                <Text style={styles.taskPlace}>{task.place}</Text>
              </View>
              <Text style={styles.taskTime}>{task.time}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#111827',
    flex: 1,
  },
  container: {
    gap: 20,
    padding: 20,
  },
  hero: {
    backgroundColor: '#1f2937',
    borderRadius: 8,
    gap: 8,
    padding: 20,
  },
  kicker: {
    color: '#34d399',
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '900',
  },
  subtitle: {
    color: '#cbd5e1',
    fontSize: 16,
    lineHeight: 22,
  },
  earnings: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 18,
  },
  earningsLabel: {
    color: '#475569',
    fontSize: 15,
  },
  earningsValue: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '900',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '900',
  },
  task: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 14,
    padding: 14,
  },
  marker: {
    backgroundColor: '#2563eb',
    borderRadius: 14,
    height: 28,
    width: 28,
  },
  taskBody: {
    flex: 1,
    gap: 4,
  },
  taskLabel: {
    color: '#64748b',
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  taskPlace: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '800',
  },
  taskTime: {
    color: '#0f766e',
    fontWeight: '800',
  },
});
