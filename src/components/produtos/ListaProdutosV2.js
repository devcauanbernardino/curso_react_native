// Importa a biblioteca React, que é fundamental para criar componentes.
import React from 'react';
// Importa os componentes 'Text' (para exibir texto) e 'FlatList' (para renderizar listas de forma otimizada) do React Native.
import { Text, FlatList } from 'react-native';
// Importa os estilos definidos no arquivo 'estilo.js' local.
import estilo from './estilo';
// Importa o array de produtos do arquivo 'produtos.js'.
import produtos from './produtos';

// Define e exporta por padrão um componente funcional. 'props' receberia as propriedades passadas ao componente, mas não são usadas aqui.
export default props => {
  // Define uma função chamada 'produtosRender' que será responsável por renderizar cada item da lista.
  // Ela recebe um objeto como argumento, e usa a desestruturação de objeto ({ item: p }) para extrair a propriedade 'item' e renomeá-la para 'p'.
  const produtosRender = ({ item: p }) => {
    // A função retorna um componente 'Text' que será a representação visual de um item da lista.
    return (
      // O componente 'Text' exibirá o ID e o nome do produto.
      <Text>
        {p.id}) {p.nome}
      </Text>
    );
  };

  // O componente principal retorna o JSX (a estrutura visual) que será renderizado na tela.
  return (
    // Usa um Fragment (<>...</>) para agrupar múltiplos elementos sem adicionar um nó extra à árvore de componentes.
    <>
      {/* Exibe um título "Lista" aplicando o estilo 'txtG' que foi importado. */}
      <Text style={estilo.txtG}>Lista</Text>
      {/* O componente 'FlatList' é usado para exibir listas de dados de forma eficiente. */}
      <FlatList
        // A propriedade 'data' recebe o array de dados a ser renderizado (neste caso, a lista de produtos importada).
        data={produtos}
        // 'keyExtractor' é uma função que diz à FlatList como obter uma chave única para cada item. É crucial para o desempenho.
        // Aqui, estamos usando o 'id' do produto como chave e convertendo-o para string.
        keyExtractor={i => `${i.id}`}
        // 'renderItem' é uma propriedade que recebe uma função para renderizar cada item da lista.
        // Estamos passando a função 'produtosRender' que definimos anteriormente.
        renderItem={produtosRender}
      ></FlatList>
    </>
  );
};
