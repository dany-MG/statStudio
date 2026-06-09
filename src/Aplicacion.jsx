import React from 'react';
import ReactDOM from 'react-dom';

import { BrowserRouter } from 'react-router-dom';
import MainPage from './componentes/MainPage.jsx';

import { createRoot } from 'react-dom/client';
import './styles/styles.css';
import 'bootstrap/dist/css/bootstrap.min.css';

class Aplicacion extends React.Component{
    render(){
        return (
            <BrowserRouter>
                <MainPage />
            </BrowserRouter>
        );
    }
}
export default Aplicacion;

const rootElement = document.getElementById("contenedor");
const root = createRoot(rootElement);
root.render(<Aplicacion />);