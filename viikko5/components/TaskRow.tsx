import { Pressable, Text, StyleSheet } from 'react-native';
import { Task } from '../types';

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function TaskRow({ task, onToggle, onRemove }: Props) {
  return (
    <Pressable
      onPress={() => onToggle(task.id)}
      onLongPress={() => onRemove(task.id)}
    >
      <Text style={[styles.text, task.done && styles.done]}>
        {task.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 16, paddingVertical: 8 },
  done: { textDecorationLine: 'line-through', color: '#888' },
});