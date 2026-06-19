import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Header.jsx';
import ExContainer from './ExContainer.jsx';
import background from '../public/statStudio_background.webp';

class Dashboard extends React.Component{
    render() {
        return(
            <div style={{
                backgroundImage: `url(${background})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed', // Evita que el fondo se mueva al hacer scroll en el formulario
                minHeight: '100vh'
            }}>
                {/* La barra de navegación superior siempre visible */}
                <Header />
                
                {/* 2. El Manager se encarga de mostrar la cuadrícula, el formulario o la prueba */}
                <ExContainer />
            </div>
        )
    }
}
export default Dashboard;