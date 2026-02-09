import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/screens/chat')}>
          <Text style={styles.gridText}>New Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/screens/history')}>
          <Text style={styles.gridText}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/screens/models')}>
          <Text style={styles.gridText}>Models</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/screens/settings')}>
          <Text style={styles.gridText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC', // background-DEFAULT
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '90%',
  },
  gridItem: {
    width: '45%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: '2.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  gridText: {
    fontSize: 18,
    color: '#1E293B', // text-DEFAULT
    fontWeight: 'bold',
  },
});
