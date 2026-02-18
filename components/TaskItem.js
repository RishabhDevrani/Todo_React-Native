import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TaskItem = ({ item, onToggle, onDelete }) => {
  return (
    <View style={styles.itemContainer}>
      <TouchableOpacity 
        style={[styles.checkbox, item.completed && styles.checkboxCompleted]} 
        onPress={() => onToggle(item.id)}
      >
        {item.completed && <Ionicons name="checkmark" size={16} color="white" />}
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.textContainer} onPress={() => onToggle(item.id)}>
        <Text style={[styles.itemText, item.completed && styles.itemTextCompleted]}>
          {item.text}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteButton}>
        <Ionicons name="trash-outline" size={24} color="#FF6B6B" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3, // For Android shadow
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#6C63FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  checkboxCompleted: {
    backgroundColor: '#6C63FF',
  },
  textContainer: {
    flex: 1,
  },
  itemText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  itemTextCompleted: {
    color: '#aaa',
    textDecorationLine: 'line-through',
  },
  deleteButton: {
    padding: 5,
  },
});

export default TaskItem;
