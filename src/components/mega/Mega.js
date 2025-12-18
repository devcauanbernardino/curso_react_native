// Importa o React e a classe Component da biblioteca 'react'.
import React, { Component } from 'react';
// Importa os componentes Button, Text, TextInput e View da biblioteca 'react-native'.
import { Button, Text, TextInput, View } from 'react-native';
// Importa os estilos globais definidos no arquivo Estilo.js.
import Estilo from '../Estilo';
// Importa o componente MegaNumero, que será usado para exibir cada número gerado.
import MegaNumero from './MegaNumero';

// Define e exporta a classe Mega como um componente React.
export default class Mega extends Component {
  // O 'state' é um objeto que armazena os dados do componente que podem mudar com o tempo.
  state = {
    // 'qtdeNumeros' armazena a quantidade de números a serem gerados. O valor inicial vem das props do componente.
    qtdeNumeros: this.props.qtdeNumeros,
    // 'numeros' é um array que irá armazenar os números gerados. Começa vazio.
    numeros: [],
  };

  // Método para atualizar a quantidade de números no estado.
  alterarQtdeNumero(qtde) {
    // 'setState' é usado para atualizar o estado. O React re-renderiza o componente quando o estado muda.
    // O `+` antes de `qtde` converte o valor (que vem do TextInput como string) para um número.
    this.setState({ qtdeNumeros: +qtde });
  }

  // Função para gerar um número aleatório que ainda não existe no array 'nums'.
  gerarNumeroNaoContido = nums => {
    // Gera um número inteiro aleatório entre 1 e 60.
    const novo = parseInt(Math.random() * 60) + 1;
    // Verifica se o número 'novo' já está no array 'nums'.
    // Se estiver, chama a função novamente (recursão) para gerar outro número.
    // Se não estiver, retorna o número 'novo'.
    return nums.includes(novo) ? this.gerarNumeroNaoContido(nums) : novo;
  };

  // Versão alternativa e mais funcional para gerar os números.
  // gerarNumeros = () => {
  //   // Cria um array com o tamanho definido em 'qtdeNumeros'.
  //   const numeros = Array(this.state.qtdeNumeros)
  //     // Preenche o array com valores vazios (necessário para usar reduce).
  //     .fill()
  //     // 'reduce' é usado para construir o array de números. 'n' é o acumulador (o array sendo construído).
  //     .reduce((n) => [...n, this.gerarNumeroNaoContido(n)], [])
  //     // Ordena os números em ordem crescente.
  //     .sort((a, b) => a -b)
  //   // Atualiza o estado com o novo array de números gerados.
  //   this.setState({ numeros })
  // }

  // Função para gerar os números da Mega-Sena.
  gerarNumeros = () => {
    // Desestrutura 'qtdeNumeros' do estado para facilitar o acesso.
    const { qtdeNumeros } = this.state;
    // Cria um array vazio para armazenar os números gerados nesta execução.
    const numeros = [];
    // Loop que executa 'qtdeNumeros' vezes.
    for (let i = 0; i < qtdeNumeros; i++) {
      // Gera um número que não está contido no array 'numeros' que está sendo construído.
      const n = this.gerarNumeroNaoContido(numeros);
      // Adiciona o novo número ao array.
      numeros.push(n);
    }
    // Ordena o array de números em ordem crescente.
    numeros.sort((a, b) => a - b);
    // Atualiza o estado do componente com o array de números gerados e ordenados.
    this.setState({ numeros });
  };

  // Função para renderizar os componentes 'MegaNumero' para cada número gerado.
  exibirNumeros = () => {
    // Pega o array de números do estado.
    const nums = this.state.numeros;
    // 'map' percorre o array 'nums' e retorna um componente <MegaNumero> para cada item.
    return nums.map(num => {
      // Retorna o componente, passando o número como prop 'num' e uma 'key' única.
      return <MegaNumero key={num} num={num} />;
    });
  };

  // O método render() é obrigatório em componentes de classe e retorna o que será exibido na tela.
  render() {
    // Retorna os elementos JSX que compõem a interface do componente.
    return (
      // O Fragment (<> ... </>) agrupa múltiplos elementos sem adicionar um nó extra ao DOM.
      <>
        {/* Componente de texto que exibe o título do gerador. */}
        <Text style={Estilo.txtG}>Gerador de Mega-Sena</Text>
        {/* Campo de entrada para o usuário definir a quantidade de números. */}
        <TextInput
          // Define o teclado para ser do tipo numérico.
          keyboardType={'numeric'}
          // Estilo inline para adicionar uma borda na parte inferior.
          style={{ borderBottomWidth: 1 }}
          // Texto que aparece no campo antes do usuário digitar algo.
          placeholder="Qtde de Números"
          // O valor exibido no campo é controlado pelo estado do componente.
          // É importante converter para string para evitar avisos no React Native.
          value={`${this.state.qtdeNumeros}`}
          // Função que é chamada toda vez que o texto no campo muda.
          // Usa uma arrow function para garantir que o 'this' se refira à instância da classe Mega.
          onChangeText={qtde => this.alterarQtdeNumero(qtde)}
        />
        {/* Botão que, ao ser pressionado, chama a função para gerar os números. */}
        <Button title="Gerar" onPress={this.gerarNumeros} />
        {/* View que serve como container para os números gerados. */}
        <View
          style={{
            // Estilos para organizar os números em uma grade flexível.
            marginTop: 20,
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {/* Chama a função que renderiza os componentes de número. */}
          {this.exibirNumeros()}
        </View>
      </>
    );
  }
}
