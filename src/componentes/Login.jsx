import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../public/statStudio_logo.webp';

class Login extends React.Component {
  render() {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        
        {/* Contenedor principal con borde sutil azul y fondo translúcido */}
        <div className="p-5 rounded-5" style={{ 
          maxWidth: '550px', 
          width: '100%', 
          backgroundColor: '#0a1128', /* Ligeramente más claro que el body */
          border: '2px solid #225ce8',
          boxShadow: '0 8px 32px rgba(34, 92, 232, 0.35)'
        }}>
          <img 
            src={logo} 
            alt="statStudio" 
            className="img-fluid mx-auto d-block" 
            style={{ maxWidth: '200px' }} 
          />
          <h2 className="text-center mb-5 text-uppercase fw-bold stat-title">
            Iniciar Sesión
          </h2>
          
          <form>
            <div className="row mb-4 align-items-center">
              <label htmlFor="inputId" className="col-sm-4 col-form-label text-sm-end fw-bold" style={{ color: '#48e5e5' }}>
                USUARIO
              </label>
              <div className="col-sm-8">
                <input 
                  type="text" 
                  className="form-control rounded-5 stat-input" 
                  id="inputId" 
                  placeholder="ID de acceso"
                />
              </div>
            </div>
            
            <div className="row mb-5 align-items-center">
              <label htmlFor="inputPassword" className="col-sm-4 col-form-label text-sm-end fw-bold" style={{ color: '#48e5e5' }}>
                CONTRASEÑA
              </label>
              <div className="col-sm-8">
                <input 
                  type="password" 
                  className="form-control rounded-5 stat-input" 
                  id="inputPassword" 
                  placeholder="••••••••"
                />
              </div>
            </div>
            
            <div className="d-flex justify-content-center mt-4">
              <button type="submit" className="btn px-5 py-2 fw-bold rounded-5 stat-btn">
                ENTRAR
              </button>
            </div>
          </form>
          
        </div>
      </div>
    );
  }
}

export default Login;