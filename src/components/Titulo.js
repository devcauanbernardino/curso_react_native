import React, {Fragment} from "react";
import { View, Text } from "react-native";
import estilo from "./estilo";
import { Fragment } from "react";

export default props => (
    <Fragment>
        <Text style={estilo.txtG}>{props.principal}</Text>
        <Text>{props.secundario}</Text>
    </Fragment>
   
)