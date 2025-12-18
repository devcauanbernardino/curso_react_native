// Importa a biblioteca React, essencial para a criação de componentes.
import React from 'react';
// Importa o componente 'Text' do React Native para exibir texto.
import { Text } from 'react-native';
// Importa os estilos definidos no arquivo 'estilo.js'.
import estilo from './estilo';
// Importa o array de produtos do arquivo 'produtos.js'.
import produtos from './produtos';

// Define e exporta por padrão um componente funcional. 'props' não são usadas aqui.
export default props => {
  // Define uma função chamada 'obterLista'.
  function obterLista() {
    // Usa a função 'map' para percorrer cada item do array 'produtos'.
    // 'map' cria um novo array com os resultados da chamada de uma função para cada elemento do array.
    return produtos.map(p => {
      // Para cada produto 'p' no array, retorna um componente 'Text'.
      // A propriedade 'key' é crucial para o React identificar cada item de forma única e otimizar a renderização. Usamos o 'id' do produto.
      // O conteúdo do 'Text' exibe o id, nome e preço do produto.
      return (
        <Text key={p.id}>
          {p.id}) {p.nome} tem o preço de R$ {p.preco}
        </Text>
      );
    });
  }

  // O componente retorna o JSX que será renderizado.
  return (
    // Usa um Fragment (<>...</>) para agrupar múltiplos elementos.
    <>
      {/* Exibe um título aplicando o estilo 'txtG'. */}
      <Text style={estilo.txtG}>Lista de Produtos</Text>
      {/* Chama a função 'obterLista()'. O React renderizará o array de componentes <Text> que a função retorna. */}
      {obterLista()}
    </>
  );
};
