// AddButton.jsx
// Botão “+” centralizado logo abaixo do header.
// Propriedades: onClick (função para abrir o modal)

export default function AddButton({ onClick }) {
  return (
    <div className='w-full flex justify-center mt-4'>
      <button
        type='button'
        onClick={onClick}
        aria-label='Adicionar nova tarefa'
        className=" 
          botao-mais
          bg-white/10 
          text-white      
          w-14 h-14          
          text-3xl           /* tamanho do símbolo '+' */
          flex items-center justify-center
          transition
        "
      >
        +
      </button>
    </div>
  );
}
