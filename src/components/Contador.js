import React, { useState } from "react";
import { Text, Button } from "react-native";
import estilo from './estilo';

export default ({inicial = 0, passo = 1}) => {
    // let numero = props.inicial
    const [numero, setNumero] = useState(inicial)

    const inc = () => {
        setNumero(numero + passo)
        numero++
    }
    const dec = () => {
        setNumero(numero - passo)
        numero++
    }
    return (
        <>
            <Text style={estilo.txtG}>{numero}</Text>
            <Button title="+" onPress={inc}/>
            <Button title="-" onPress={dec}/>
        </>
    )
}
