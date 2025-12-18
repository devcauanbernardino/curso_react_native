import React from 'react';
import { Button } from 'react-native';

export default props => {
  const executar = () => {
    console.warn('Exec!!');
  }

  return (
    <>
      <Button 
        title="Executar! 01" 
        onPress={executar}>
      </Button>

      <Button 
        title="Executar! 02" 
        onPress={function() {
            console.warn('Exec02!!')
        }}>
      </Button>
      <Button 
        title="Executar! 02" 
        onPress={() =>{
            console.warn('Exec03!!')
        }}>
      </Button>
    </>
  );
};
