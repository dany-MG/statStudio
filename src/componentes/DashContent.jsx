import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ExChart from './ExChart.jsx';

class DashContent extends React.Component {
  
  handleMouseOver = (e) => {
    e.currentTarget.style.border = '1px solid #225ce8';
    e.currentTarget.style.boxShadow = '0 0 25px rgba(34, 92, 232, 0.3)';
    e.currentTarget.style.transform = 'translateY(-3px)';
  }

  handleMouseOut = (e) => {
    e.currentTarget.style.border = '1px solid rgba(34, 92, 232, 0.25)';
    e.currentTarget.style.boxShadow = 'none';
    e.currentTarget.style.transform = 'translateY(0)';
  }

  render() {
    // CORRECCIÓN: Faltaba extraer onVer de las props
    const { ejercicios, onCrear, onModificar, onProbar, onVer, onEliminar } = this.props;

    const cardBaseStyle = {
      backgroundColor: 'rgba(10, 17, 40, 0.65)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(34, 92, 232, 0.25)',
      transition: 'all 0.3s ease',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    };

    const chartPlaceholderStyle = {
      height: '160px',
      backgroundColor: 'rgba(5, 10, 23, 0.5)',
      border: '1px dashed rgba(72, 229, 229, 0.3)',
      color: '#a0aec0',
      fontSize: '0.9rem',
      letterSpacing: '0.5px'
    };

    return (
      <div className="container py-5" style={{ minHeight: 'calc(100vh - 75px)', color: '#fff' }}>
        
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-4">
          <div>
            <h1 className="fw-bold display-5 m-0" style={{ color: '#48e5e5' }}>
              Bienvenido admin
            </h1>
            <p className="m-0 mt-2 text-white fs-5">
              Administra, simula y edita el repositorio estadístico.
            </p>
          </div>
          
          <div>
            <button 
              onClick={onCrear} 
              className="btn px-4 py-2 fw-bold rounded-5" style={{
              backgroundColor: 'transparent',
              border: '2px solid #48e5e5',
              color: '#48e5e5',
              boxShadow: '0 0 15px rgba(72, 229, 229, 0.2)'
            }}
            onMouseOver={(e) => { e.target.style.backgroundColor = '#48e5e5'; e.target.style.color = '#0a1128'; }}
            onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#48e5e5'; }}
            >
               NUEVO EJERCICIO
            </button>
          </div>
        </div>

        <div className="row g-4">
          {ejercicios.map((ejercicio) => (
            <div key={ejercicio.id} className={`col-12 ${ejercicio.tamaño || 'col-md-6'}`}>
              <div 
                className="p-4 rounded-4 h-100"
                style={cardBaseStyle}
                onMouseOver={this.handleMouseOver}
                onMouseOut={this.handleMouseOut}
              >
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h4 className="fw-bold m-0 text-truncate pe-2" style={{ maxWidth: '80%' }}>
                    {ejercicio.titulo}
                  </h4>
                  <span className="badge rounded-pill px-2 py-1 fs-6" style={{ backgroundColor: 'rgba(72, 229, 229, 0.15)', color: '#48e5e5' }}>
                    {ejercicio.categoria}
                  </span>
                </div>
                <div className="rounded-3 my-3 p-2" style={{ height: '170px', backgroundColor: 'rgba(5, 10, 23, 0.4)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <ExChart categoria={ejercicio.categoria} parametros={ejercicio.parametros} />
                </div>

                <div className="d-flex flex-wrap justify-content-between gap-2 mt-3 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  
                  <div className="d-flex gap-2">
                    <button 
                      onClick={() => onVer(ejercicio)}
                      className="btn btn-sm px-3 rounded-5 fw-bold" 
                      style={{ border: '1px solid #48e5e5', color: '#48e5e5', backgroundColor: 'transparent' }} 
                      onMouseOver={(e) => { e.target.style.backgroundColor = '#48e5e5'; e.target.style.color = '#0a1128'; }} 
                      onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#48e5e5'; }}
                    >
                      Ver
                    </button>
                    <button 
                      onClick={() => onProbar(ejercicio)} 
                      className="btn btn-sm px-3 rounded-5 fw-bold" 
                      style={{ border: '1px solid #a855f7', color: '#a855f7', backgroundColor: 'transparent' }} 
                      onMouseOver={(e) => { e.target.style.backgroundColor = '#a855f7'; e.target.style.color = '#0a1128'; }} 
                      onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#a855f7'; }}
                    >
                      Probar
                    </button>
                  </div>

                  <div className="d-flex gap-2">
                    <button 
                      onClick={() => onModificar(ejercicio)} 
                      className="btn btn-sm px-3 rounded-5 fw-bold" 
                      style={{ border: '1px solid #225ce8', color: '#225ce8', backgroundColor: 'transparent' }} 
                      onMouseOver={(e) => { e.target.style.backgroundColor = '#225ce8'; e.target.style.color = '#0a1128'; }} 
                      onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#225ce8'; }}
                    >
                      Modificar
                    </button>
                    <button 
                      onClick={() => onEliminar(ejercicio.id)} 
                      className="btn btn-sm px-3 rounded-5 fw-bold" 
                      style={{ border: '1px solid #e8225c', color: '#e8225c', backgroundColor: 'transparent' }} 
                      onMouseOver={(e) => { e.target.style.backgroundColor = '#e8225c'; e.target.style.color = '#0a1128'; }} 
                      onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#e8225c'; }}
                    >
                      Eliminar
                    </button>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    );
  }
}

export default DashContent;