import React from 'react'
import { StyleSheet } from "react-native"
// import X, { Comp1, Comp2 } from './components/multi'
// import Primeiro from './components/primeiro'
// import Minmax from './components/Minmax'
// import Aleatorio from './components/Aleatorio'
// import Titulo from './components/Titulo'
// import Botao from './components/Botao'
// import Contador from './components/Contador'
// import Pai from './components/direta/Pai'
// import Pai from './components/indireta/Pai'
// import ContadorV2 from './components/contador/ContadorV2'
// import Diferenciar from './components/Diferenciar'
import { SafeAreaView } from 'react-native-safe-area-context'
// import FlexboxV4 from './components/layout/FlexboxV4'
import Mega from './components/mega/Mega'
// import FlexboxV3 from './components/layout/FlexboxV3'
// import ListaProdutosV2 from './components/produtos/ListaProdutosV2'
// import DigiteSeuNome from './components/DigiteSeuNome'
// import UsuarioLogado from './components/UsuarioLogado'
// import ListaProdutos from './components/produtos/ListaProdutos'
// import Familia from './components/relacao/Familia'
// import Membro from './components/relacao/Membro'
// import Parimpar from './components/Parimpar'
// import FlexboxV1 from './components/layout/FlexboxV1'
// import FlexboxV2 from './components/layout/FlexboxV2'





export default () => {
    <SafeAreaView style={style.App}>
        <Mega qtdeNumeros={7}></Mega>
        {/* <FlexboxV4></FlexboxV4> */}
        {/* <FlexboxV3></FlexboxV3> */}
        {/* <FlexboxV2/> */}
        {/* <FlexboxV1/> */}
        {/* <DigiteSeuNome></DigiteSeuNome> */}
        {/* <ListaProdutosV2/> */}
        {/* <ListaProdutos/>
        <UsuarioLogado usuario={{nome: 'Gui', email: 'gui@gui.com'}}></UsuarioLogado> */}
        {/* <Familia>
            <Membro nome="Bia" sobrenome="Arruda"></Membro>
            <Membro nome="Carlos" sobrenome="Arruda"></Membro>
        </Familia>
        <Familia>
            <Membro nome="Ana" sobrenome="Silva"></Membro>
            <Membro nome="Julia" sobrenome="Silva"></Membro>
        </Familia> */}
        {/* <Parimpar num={5}></Parimpar> */}
        {/* <Diferenciar></Diferenciar> */}
        {/* <ContadorV2></ContadorV2> */}
        {/* <Pai></Pai> */}
        {/* <Pai></Pai> */}
        {/* <Contador inicial ={100} passo={13}/> */}
        {/* <Botao/> */}
        {/* <Titulo principal='Cadastro Produto'
            secundario='Tela de Cadastro do Produto'/> */}
        {/* <Aleatorio min={10} max={60}/>
        <Aleatorio min={10} max={60}/>
        <Aleatorio min={10} max={60}/>
        <Aleatorio min={10} max={60}/> */}
        {/* <Minmax min='3' max='20'/>
        <Minmax min={1} max={94}/> */}
        {/* <X/>
        <Comp1/>
        <Comp2/>
        <Primeiro/> */}
    </SafeAreaView>
    
}

const style = StyleSheet.create({
    App: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    }
})