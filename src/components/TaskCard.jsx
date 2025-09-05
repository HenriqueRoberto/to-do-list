// TaskCard.jsx
// Card de tarefa: mostra título, descrição e botão Excluir.
// Props: task { id, title, description }, onDelete(id)

export default function TaskCard({ task, onDelete }) {
  return (
    <article
      className='
        card-task
        text-white
        rounded-xl
        p-4
        ring-1 ring-white/10
        shadow-sm
        text-center
        z-100
      '
    >
      <h3 className='text-lg font-semibold tracking-tight'>{task.title}</h3>
      {task.description && (
        <p className='mt-2 text-sm text-zinc-300'>{task.description}</p>
      )}

      <div className='mt-4'>
        <button
          type='button'
          onClick={() => onDelete(task.id)}
          className='
            botao-excluir 
            p-2
            rounded-lg
            transition
            
          '
        >
          <img src='/icon-lixo-30.png' alt='Excluir tarefa' />
        </button>
      </div>
    </article>
  );
}
