// Importa a biblioteca React para permitir a criação de componentes.
import React from 'react';
// Importa o componente Text do React Native, que é usado para exibir texto.
import { Text } from 'react-native';
// Importa os estilos definidos no arquivo './estilo.js'.
import estilo from './estilo';
// Importa o componente 'If' de um arquivo local, que é usado para renderização condicional.
import If from './If';

// Define e exporta um componente funcional que recebe 'props' (propriedades) como argumento.
export default props => {
  // Cria uma constante 'usuario'. Se 'props.usuario' existir (não for nulo ou indefinido), 'usuario' recebe seu valor.
  // Caso contrário, 'usuario' recebe um objeto vazio {}. Isso evita erros de "propriedade de nulo".
  const usuario = props.usuario || {};
  // Retorna o JSX que será renderizado na tela.
  return (
    // Usa um Fragment (<>) para agrupar múltiplos elementos sem adicionar um nó extra na árvore de componentes.
    <>
      {/* Utiliza o componente 'If' para exibir seu conteúdo interno apenas se a condição 'teste' for verdadeira. */}
      {/* A condição verifica se o objeto 'usuario' existe E se as propriedades 'nome' E 'email' dentro dele também existem. */}
      <If teste={usuario && usuario.nome && usuario.email}>
        {/* Se a condição for verdadeira, este componente Text será renderizado. */}
        <Text style={estilo.txtG}>
          {/* Exibe o nome e o email do usuário. */}
          {usuario.nome} - {usuario.email}
        </Text>
      </If>
    </>
  );
};
