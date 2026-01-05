import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';

export default function DetailScreen({ route }) {
  const [task, setTask] = useState(route.params.task);

  const toggleStatus = () => {
    setTask({ ...task, completed: !task.completed });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      <Text>User ID: {task.userId}</Text>

           {task.completed ? (
            <View style={{flexDirection:'row'}}>
                      <Text style={{alignSelf:'center'}}>Status:</Text>
        <View style={styles.completedBadge}>
          <Text style={styles.completedText}>✓ Completed</Text>
        </View>
        </View>
      ) : (
          <View style={{flexDirection:'row'}}>
                              <Text style={{alignSelf:'center'}}>Status:</Text>
        <View style={styles.incompleteBadge}>
          <Text style={styles.incompleteText}>✗ Incomplete</Text>
        </View>
        </View>
      )}
      {/* <Text>Status: {task.completed ? 'Completed' : 'Incomplete'}</Text> */}
 <TouchableOpacity
    style={[
      styles.filterButton,
    ]}
onPress={toggleStatus}
  >
    <Text style={styles.buttonText}>Toggle Status</Text>
  </TouchableOpacity>
      {/* <Button title="Toggle Status" onPress={toggleStatus} /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 18,
     fontWeight: 'bold' },
       filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#000',
    backgroundColor: '#fff',
marginTop:20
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
    marginLeft:15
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
        marginLeft:15
  },
  incompleteText: {
    color: '#C62828',
    alignSelf: 'center',
    fontWeight: '600',
  },
});
