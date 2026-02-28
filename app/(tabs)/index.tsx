import { Cairo_400Regular, Cairo_700Bold, useFonts } from '@expo-google-fonts/cairo';
import * as SplashScreen from 'expo-splash-screen';
import React, { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

SplashScreen.preventAutoHideAsync();

export default function ToDoList() {
  const [goal, setGoal] = useState<string>('');
  const [goalsList, setGoalsList] = useState<{ id: string; text: string }[]>([]);

  let [fontsLoaded] = useFonts({
    Cairo_700Bold,
    Cairo_400Regular,
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  const addGoalHandler = () => {
    if (goal.trim().length === 0) return;
    setGoalsList((currentGoals) => [
      ...currentGoals,
      { id: Math.random().toString(), text: goal }
    ]);
    setGoal('');
  };

  const deleteGoalHandler = (goalId: string) => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to remove this task?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive",
          onPress: () => {
            setGoalsList((currentGoals) => {
              return currentGoals.filter((g) => g.id !== goalId);
            });
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Daily Tasks</Text>
      </View>

      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          placeholder="Add a new goal..."
          placeholderTextColor="#999"
          value={goal}
          onChangeText={setGoal}
        />
        <TouchableOpacity style={styles.addButton} onPress={addGoalHandler}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Task List ({goalsList.length})</Text>

      <FlatList
        data={goalsList}
        renderItem={(itemData) => (
          <TouchableOpacity 
            activeOpacity={0.7} 
            onPress={() => deleteGoalHandler(itemData.item.id)}
            style={styles.goalItem}
          >
            <View style={styles.statusDot} />
            <Text style={styles.goalText}>{itemData.item.text}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContainer}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 60,
  },
  header: {
    paddingHorizontal: 25,
    marginBottom: 20,
  },
  headerTitle: {
    color: '#1a1a1a',
    fontSize: 34,
    fontFamily: 'Cairo_700Bold',
  },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    padding: 10,
    borderRadius: 15,
    gap: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  input: {
    flex: 1,
    height: 50,
    fontFamily: 'Cairo_400Regular',
    fontSize: 16,
    paddingHorizontal: 10,
  },
  addButton: {
    backgroundColor: '#3a8e4c',
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 28,
    fontFamily: 'Cairo_700Bold',
    marginTop: -4,
  },
  sectionTitle: {
    fontFamily: 'Cairo_700Bold',
    fontSize: 18,
    marginHorizontal: 25,
    marginTop: 25,
    marginBottom: 10,
    color: '#666',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 12,
  },
  goalItem: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  goalText: {
    color: '#333',
    fontSize: 16,
    fontFamily: 'Cairo_400Regular',
    flex: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3a8e4c',
    marginRight: 15,
  },
});