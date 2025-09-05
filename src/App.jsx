import { useState } from 'react';
import Header from './components/Header.jsx';
import AddButton from './components/AddButton.jsx';
import AddTaskModal from './components/AddTaskModal.jsx';
import TaskGrid from './components/TaskGrid.jsx';

// contador global
let nextId = 1;

export default function App() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [tasks, setTasks] = useState([]);

  function AddTask({ title, description }) {
    // cria uma nova tarefa com id incremental
    const newTask = {
      id: nextId++, // incrementa toda vez que adiciona
      title,
      description,
    };

    // adiciona a nova tarefa ao array de tasks
    setTasks((prev) => [...prev, newTask]);
  }

  function DeleteTask(id) {
    // filtra fora a tarefa com o id correspondente
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className='flex flex-col min-h-screen bg-black'>
      {/* Cabeçalho (titulo) */}
      <Header />

      {/* Botão "+" centralizado logo abaixo do header */}
      <section aria-label='Controles'>
        <AddButton onClick={() => setModalOpen(true)} />
      </section>

      {/* Container principal da lista de tarefas */}
      <section className='flex-1 container mx-auto px-4'>
        <TaskGrid tasks={tasks} onDelete={DeleteTask} />
      </section>
      {/* Rodapé (imagem no final da página) */}
      <footer className='fixed bottom-0 left-0 right-0'>
        {/* <img
          src='/bottom-background.avif'
          alt=''
          aria-hidden='true'
          className='w-full h-auto block select-none pointer-events-none'
        /> */}
      </footer>

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={AddTask}
      />
    </main>
  );
}
