// Componente funcional
import React from 'react';
export default function ComponenteFuncional() {
  return (
    
      <h1>Hello, desde Componente Funcional</h1>
    
  );
}

//Componente de flecha
export let ComponenteFlecha = () => {
    return (
        <h1>Hello, desde Componente de Flecha</h1>
    );
}

//componente de clase
export class ComponenteClase extends React.Component {
    render() {
        return (
            <h1>Hello, desde Componente de Clase</h1>
        );
    }
}

//export default ComponenteFuncional;