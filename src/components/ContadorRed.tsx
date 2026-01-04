import React from 'react'
import { useReducer } from 'react';

const initialState = { 
    contador: 0 

};


type ActionType = 
    | { type: 'incrementar' }
    | { type: 'decrementar' }
    | { type: 'resetear' };


const contadorReducer = ( state:typeof initialState, action: ActionType ) => {
    switch ( action.type ) {
        case 'incrementar':
            return { ...state, contador: state.contador + 1 };
        case 'decrementar':
            return { ...state, contador: state.contador - 1 };
        case 'resetear':
            return { ...state, contador: 0 };
        default:
            return state;
    }
}
   


export const ContadorRed = () => {

    const [contadorState, dispatch] = React.useReducer(contadorReducer, initialState);


  return (
    <>
        <h2>Contador: {contadorState.contador}</h2>
        <button className='btn btn-outline-primary'
                onClick={ () => dispatch({ type: 'incrementar' }) }>
            +1
        </button>
    <button className='btn btn-outline-primary'
        onClick={ () => dispatch({ type: 'decrementar' }) }>
        -1
    </button>

    <button className='btn btn-outline-danger'
        onClick={ () => dispatch({ type: 'resetear' }) }>
        Reset
    </button>   
     
    </>
  )
}

export default ContadorRed
