// PESQUISA EXPLICATIVA: Importamos o Hook 'useState' do React.
// Os Hooks são funções que permitem gerenciar estados e ciclos de vida em componentes funcionais.
import { useState } from 'react';
import './App.css';

// COMPONENTE: Card de Personagens (Modificado para ser dinâmico)
function Card({ nome, imagem, saga, distrito, especialidade, personalidade }) {
  
  /* CONCEITO DE STATE / useState:
    Criamos um estado chamado 'visualizado' que começa como 'false'.
    - 'visualizado': guarda o valor atual do estado.
    - 'setVisualizado': é a função que usamos para alterar esse valor.
    Quando o estado muda, o React atualiza o componente na tela automaticamente.
  */
  const [visualizado, setVisualizado] = useState(false);

  // Função disparada no clique do botão
  const handleVerPerfil = () => {
    setVisualizado(true); // Modifica o estado para true
    alert(`Você está vendo o perfil de ${nome} do Distrito ${distrito}!`);
  };

  return (
    // A classe do CSS muda dinamicamente baseada no estado ('visto')
    <div className={`card ${visualizado ? 'visto' : ''}`}>
      <h1>{nome}</h1>

      <img src={imagem} alt={nome} />

      <p><strong>Saga:</strong> {saga}</p>
      <p><strong>Distrito:</strong> {distrito}</p>
      <p><strong>Especialidade:</strong> {especialidade}</p>
      <p><strong>Personalidade:</strong> {personalidade}</p>

      {/* APLICAÇÃO DO HOOK: O botão muda de texto e comportamento dependendo do estado */}
      <button onClick={handleVerPerfil}>
        {visualizado ? 'Perfil Visto' : 'Ver Perfil'}
      </button>
    </div>
  );
}

// COMPONENTE PRINCIPAL
function App() {
  // Array de objetos contendo os dados dos personagens para os Cards
  const personagens = [
    {
      id: 1,
      nome: "Finnick Odair",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaFSrMZaSFkgGI8dVsYFmx0Ob0OqnAKmmrog&s",
      saga: "Jogos Vorazes",
      distrito: "4",
      especialidade: "Tridente",
      personalidade: "Corajoso"
    },
    {
      id: 2,
      nome: "Katniss Everdeen",
      imagem: "https://hips.hearstapps.com/hmg-prod/images/jennifer-lawrence-katniss-everdeen-the-hunger-games-mockingjay-6888da0fcd367.jpg?crop=1xw:0.84375xh;0.0814xw,0.0269xh",
      saga: "Jogos Vorazes",
      distrito: "12",
      especialidade: "Arco e Flecha",
      personalidade: "Determinada"
    },
    {
      id: 3,
      nome: "Peeta Mellark",
      imagem: "https://upload.wikimedia.org/wikipedia/en/thumb/8/84/Peeta_Mellark_01.jpg/250px-Peeta_Mellark_01.jpg",
      saga: "Jogos Vorazes",
      distrito: "12",
      especialidade: "Camuflagem",
      personalidade: "Gentil"
    }
  ];

  return (
    <div className="app">
      {/* Renderização dinâmica usando .map()
        Passamos os dados de cada personagem como props para o componente Card.
      */}
      {personagens.map((personagem) => (
        <Card key={personagem.id} {...personagem} />
      ))}
    </div>
  );
}

export default App;