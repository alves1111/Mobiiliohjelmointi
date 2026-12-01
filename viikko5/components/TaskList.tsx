import { FlatList } from 'react-native';
import { Task } from '../types';
import TaskRow from './TaskRow';

type Props = {
  tasks: Task[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function TaskList({ tasks, onToggle, onRemove }: Props) {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskRow task={item} onToggle={onToggle} onRemove={onRemove} />
      )}
    />
  );
}