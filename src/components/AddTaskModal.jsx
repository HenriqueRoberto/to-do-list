// AddTaskModal.jsx
// Modal (pop-up) para criar tarefa. Controlado por props: isOpen, onClose, onAdd.
// Contém: input (título), textarea (descrição), botão "Adicionar tarefa".
// Ao enviar, chama onAdd({ title, description }) e fecha.

import { useState, useEffect } from 'react';

export default function AddTaskModal({ isOpen, onClose, onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setDescription('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDesc = description.trim();
    if (!trimmedTitle) return; // título obrigatório
    onAdd({ title: trimmedTitle, description: trimmedDesc });
    onClose();
  }

  return (
    <div
      className='
        task-modal
        fixed inset-0           /* cobre toda a viewport */
        bg-black/60             /* fundo escurecido */
        flex items-center justify-center
        p-4
        z-1000
      '
      role='dialog'
      aria-modal='true'
      aria-labelledby='new-task-title'
    >
      {/* Janela do modal */}
      <form
        onSubmit={handleSubmit}
        className='
          task-modal-popup
          w-full max-w-md
          bg-zinc-900             /* caixa escura */
          text-white
          rounded-xl
          shadow-lg
          p-5
          ring-1 ring-white/10
        '
      >
        <h2
          id='new-task-title'
          className='text-xl font-semibold tracking-tight'
        >
          Nova tarefa
        </h2>

        {/* Campo: título */}
        <label className='block mt-4 text-base' htmlFor='task-title'>
          Título da tarefa
        </label>
        <input
          id='task-title'
          type='text'
          placeholder='Título da tarefa'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className='
            mt-1 w-full
            bg-zinc-800
            border border-zinc-700
            rounded-lg
            px-3 py-2
            text-base
            outline-none
            focus:ring-2 focus:ring-purple-600
          '
        />

        {/* Campo: descrição */}
        <label className='block mt-4 text-base' htmlFor='task-desc'>
          Descreva a tarefa
        </label>
        <textarea
          id='task-desc'
          placeholder='Descreva a tarefa'
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className='
            mt-1 w-full
            bg-zinc-800
            border border-zinc-700
            rounded-lg
            px-3 py-2
            outline-none
            text-base
            resize-y
            focus:ring-2 focus:ring-purple-600
          '
        />

        {/* Ações */}
        <div className='mt-5 flex gap-3 justify-end'>
          <button
            type='button'
            onClick={onClose}
            className='
              botao-cancelar
              px-4 py-2 
              bg-white/10 hover:bg-white/20
              transition
            '
          >
            Cancelar
          </button>
          <button
            type='submit'
            className='
              botao-adicionar
              px-4 py-2 
              hover:bg-purple-700
              transition
              font-medium
            '
          >
            Adicionar tarefa
          </button>
        </div>
      </form>
    </div>
  );
}
