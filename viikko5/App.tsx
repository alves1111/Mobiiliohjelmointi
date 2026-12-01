import { View, Text, StyleSheet } from 'react-native';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import useTodos from './hooks/useTodos';

export default function App() {
  const { tasks, addTask, toggleTask, removeTask } = useTodos();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo list</Text>
      <TaskInput onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 16 },
});