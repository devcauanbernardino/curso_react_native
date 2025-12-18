// Importa a biblioteca React e o hook 'useState' para permitir o uso de estado em componentes funcionais.
import React, { useState } from 'react';
// Importa os componentes 'View', 'Text' e 'TextInput' do React Native.
// View: Um container para outros componentes.
// Text: Usado para exibir texto.
// TextInput: Um campo para o usuário inserir texto.
import { View, Text, TextInput } from 'react-native';
// Importa o objeto de estilos do arquivo 'estilo.js', embora não esteja sendo usado neste componente.
import estilo from './estilo';

// Define e exporta um componente funcional chamado 'DigiteSeuNome'.
export default props => {
  // Utiliza o hook 'useState' para criar uma variável de estado chamada 'nome'.
  // 'nome' armazena o valor atual do texto.
  // 'setNome' é a função usada para atualizar o valor de 'nome'.
  // O valor inicial de 'nome' é definido como 'Teste'.
  const [nome, setNome] = useState('Teste');
  return (
    // O componente 'View' atua como um contêiner para os outros elementos.
    <View>
      {/* O componente 'Text' exibe o valor atual da variável de estado 'nome'. */}
      <Text>{nome}</Text>
      {/* O componente 'TextInput' é um campo de entrada de texto. */}
      <TextInput
        placeholder="Digite seu nome" // Texto que aparece no campo antes do usuário digitar algo.
        value={nome} // O valor exibido no campo de texto é vinculado à variável de estado 'nome'.
        onChangeText={nome => setNome(nome)} // Função que é chamada toda vez que o texto no campo muda. Ela atualiza o estado 'nome' com o novo texto.
      />
    </View>
  );
};
