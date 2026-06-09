import React from 'react';
import { Link } from 'react-router-dom'; // Importamos Link para la navegación
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../public/statStudio_logo.webp';

class Header extends React.Component {
    render() {
        return (
            <header>
                {/* Contenedor principal del nav con fondo oscuro y borde cian inferior */}
                <nav className="navbar px-4 py-2" style={{ 
                    backgroundColor: '#0a1128', 
                    borderBottom: '2px solid #225ce8',
                    boxShadow: '0 4px 15px rgba(34, 92, 232, 0.2)'
                }}>
                    <div className="container-fluid d-flex justify-content-between align-items-center">
                        <div className="navbar-brand d-flex align-items-center m-0">
                            <img 
                                src={logo} 
                                alt="statStudio Logo" 
                                width="80" 
                                height="50" 
                                className="d-inline-block align-text-top me-3"
                            />

                            <span className="fw-bold fs-3 stat-title" style={{ color: '#48e5e5', letterSpacing: '1px' }}>
                                statStudio
                            </span>
                        </div>

                        <div className="d-flex">
                            <Link 
                                to="/" 
                                className="btn px-4 py-2 fw-bold rounded-5" 
                                style={{ 
                                    backgroundColor: 'transparent',
                                    border: '2px solid #e8225c',
                                    color: '#e8225c',
                                    textDecoration: 'none'
                                }}
                                onMouseOver={(e) => {
                                    e.target.style.backgroundColor = '#e8225c';
                                    e.target.style.color = '#fff';
                                }}
                                onMouseOut={(e) => {
                                    e.target.style.backgroundColor = 'transparent';
                                    e.target.style.color = '#e8225c';
                                }}
                            >
                                CERRAR SESIÓN
                            </Link>
                        </div>

                    </div>
                </nav>
            </header>
        );
    }
}

export default Header;