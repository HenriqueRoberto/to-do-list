// TaskGrid.jsx
// Grade de tarefas: 3 por linha no desktop, 1 por linha em telas menores.
// Props: tasks (array), onDelete

import TaskCard from './TaskCard';

export default function TaskGrid({ tasks, onDelete }) {
  if (!tasks.length) return null;

  return (
    <section aria-label='Lista de tarefas' className='mt-5'>
      <div
        className='
          container-taskgrid
          grid
          md:grid-cols-1      /* 1 por linha em telas pequenas */
          lg:grid-cols-3   /* 3 por linha em >= lg */
          gap-4
        '
      >
        {tasks.map((t) => (
          <TaskCard key={t.id} task={t} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
}
