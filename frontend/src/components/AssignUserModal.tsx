import { useMutation, useQueryClient } from '@tanstack/react-query';
import { assignTask } from '../api/tasks';

type Props = {
  taskId: string;
  users: { _id: string; name: string }[];
  onClose: () => void;
};

const AssignUserModal = ({ taskId, users, onClose }: Props) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (userId: string) => assignTask(taskId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      onClose();
    },
  });

  return (
    <div className="modal">
      <h3>Assign Task</h3>
      <ul>
        {users.map(user => (
          <li key={user._id}>
            <button onClick={() => mutation.mutate(user._id)}>{user.name}</button>
          </li>
        ))}
      </ul>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
};

export default AssignUserModal;
