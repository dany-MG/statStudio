import React from 'react';
import ReactDOM from 'react-dom';

import Login from './componentes/Login.jsx';

import { createRoot } from 'react-dom/client';
import './styles/styles.css';

class Aplicacion extends React.Component{
    render(){
        return (
            <div>
                <Login />
            </div>
        );
    }
}
export default Aplicacion;

const rootElement = document.getElementById("contenedor");
const root = createRoot(rootElement);
root.render(<Aplicacion />);