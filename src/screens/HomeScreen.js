import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Button,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchTasks } from '../services/api';

export default function HomeScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadTasks = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchTasks();
      setTasks(data);
      await AsyncStorage.setItem('tasks', JSON.stringify(data));
    } catch (err) {
      const cached = await AsyncStorage.getItem('tasks');

      if (cached) {
        setTasks(JSON.parse(cached));
      } else {
        setError('Unable to fetch tasks. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadTasks();
  }, []);

  const filteredTasks = tasks.filter(task => {
    if (filter === 'COMPLETED') return task.completed;
    if (filter === 'INCOMPLETE') return !task.completed;
    return true;
  });

  if (loading) return <ActivityIndicator size="large" />;

  if (error)
    return (
      <View>
        <Text>Error fetching tasks</Text>
        <Button title="Retry" onPress={loadTasks} />
      </View>
    );

  return (
    <View style={styles.container}>
  <View style={styles.filters}>
  <TouchableOpacity
    style={[
      styles.filterButton,
      filter === 'ALL' && styles.activeButton,
    ]}
    onPress={() => setFilter('ALL')}
  >
    <Text style={styles.buttonText}>All</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.filterButton,
      filter === 'COMPLETED' && styles.activeButton,
    ]}
    onPress={() => setFilter('COMPLETED')}
  >
    <Text style={styles.buttonText}>Completed</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.filterButton,
      filter === 'INCOMPLETE' && styles.activeButton,
    ]}
    onPress={() => setFilter('INCOMPLETE')}
  >
    <Text style={styles.buttonText}>Incomplete</Text>
  </TouchableOpacity>
</View>


      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.task}
            onPress={() => navigation.navigate('Details', { task: item })}
          >
            <Text style={styles.title}>{item.title}</Text>
      {item.completed ? (
  <View style={styles.completedBadge}>
    <Text style={styles.completedText}>✓ Completed</Text>
  </View>
) : (
  <View style={styles.incompleteBadge}>
    <Text style={styles.incompleteText}>✗ Incomplete</Text>
  </View>
)}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
     padding: 10 },
  filters: { 
    flexDirection: 'row', 
    justifyContent: 'space-around' },
  task: {
    backgroundColor:'#fff',
    padding: 12,
    marginVertical:10,
    borderRadius:20,
    borderWidth:0.5
},
  title: {
     fontWeight: 'bold'
    },
     filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#000',
    backgroundColor: '#fff',
  },
  activeButton: {
backgroundColor: '#D6E9FF'
  },

  completedBadge: {
    backgroundColor: '#E6F4EA',   // light green
    borderColor: '#2E7D32',       // dark green
    borderWidth: 1,
    width: '40%',
    justifyContent: 'center',
    padding: 6,
    borderRadius: 10,
    marginTop: 5,
  },
  completedText: {
    color: '#2E7D32',
    alignSelf: 'center',
    fontWeight: '600',
  },
  incompleteBadge: {
    backgroundColor: '#FDECEA',   // light red
    borderColor: '#C62828',       // dark red
    borderWidth: 1,
    width: '40%',
    justifyContent: 'center',
    padding: 6,
    borderRadius: 10,
    marginTop: 5,
  },
  incompleteText: {
    color: '#C62828',
    alignSelf: 'center',
    fontWeight: '600',
  },
});
