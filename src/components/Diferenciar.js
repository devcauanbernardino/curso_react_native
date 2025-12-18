import React from 'react';
import { Tex, Platform } from 'react-native';
import estilo from './estilo';

export default props => {
  if (Platform.OS === 'android') {
    return <Text style={estilo.txtG}>Android</Text>;
  } else if (Platform.OS === 'ios') {
    return <Text style={estilo.txtG}>IOS</Text>;
  } else {
    return <Text style={estilo.txtG}>Eita!</Text>;
  }
};
