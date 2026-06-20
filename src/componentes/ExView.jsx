import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ExChart from './ExChart.jsx';

class ExView extends React.Component {
  render() {
    const { ejercicio, onBack } = this.props;

    if (!ejercicio) return null;

    return (
      <div className="container py-5 d-flex flex-column align-items-center">
        
        <div className="w-100 mb-4" style={{ maxWidth: '800px' }}>
          <button onClick={onBack} className="btn fw-bold" style={{ color: '#48e5e5' }}>
            ← Volver al Dashboard
          </button>
        </div>

        <div className="p-5 rounded-5 w-100" style={{ 
          maxWidth: '800px', backgroundColor: 'rgba(10, 17, 40, 0.75)', 
          backdropFilter: 'blur(10px)', border: '2px solid #48e5e5', 
          boxShadow: '0 8px 32px rgba(72, 229, 229, 0.2)' 
        }}>
          
          <div className="d-flex justify-content-between align-items-center mb-4 pb-3" style={{ borderBottom: '1px solid rgba(72, 229, 229, 0.3)' }}>
            <h2 className="fw-bold m-0" style={{ color: '#48e5e5' }}>
              Detalles del Ejercicio
            </h2>
            <span className="badge rounded-pill px-3 py-2 fs-6" style={{ backgroundColor: 'rgba(72, 229, 229, 0.15)', color: '#48e5e5' }}>
              {ejercicio.categoria}
            </span>
          </div>

          <div className="mb-4">
            <h4 className="fw-bold text-white mb-3">{ejercicio.titulo}</h4>
            <div className="p-4 rounded-4" style={{ backgroundColor: 'rgba(5, 10, 23, 0.5)', border: '1px dashed #a0aec0' }}>
              <p className="fs-5 text-light m-0 lh-lg">
                {ejercicio.enunciado}
              </p>
            </div>
          </div>

          <div className="rounded-4 mb-4 p-3" style={{ height: '250px', backgroundColor: 'rgba(5, 10, 23, 0.6)', border: '1px dashed rgba(72, 229, 229, 0.3)' }}>
            <ExChart categoria={ejercicio.categoria} parametros={ejercicio.parametros} />
          </div>

          <div className="row g-4 mt-2">
            <div className="col-12">
              <div className="p-3 rounded-4 h-100" style={{ backgroundColor: 'rgba(232, 34, 92, 0.1)', border: '1px solid rgba(232, 34, 92, 0.3)' }}>
                <label className="fw-bold d-block mb-2" style={{ color: '#e8225c' }}>PARÁMETROS / VARIABLES</label>
                <span className="text-light fs-5">{ejercicio.parametros}</span>
              </div>
            </div>
            
            <div className="col-12">
              <div className="p-3 rounded-4 h-100" style={{ backgroundColor: 'rgba(34, 92, 232, 0.1)', border: '1px solid rgba(34, 92, 232, 0.3)' }}>
                <label className="fw-bold d-block mb-3" style={{ color: '#225ce8' }}>OPCIONES Y RESPUESTA ESPERADA</label>
                <ul className="list-unstyled m-0">
                  {ejercicio.opciones && ejercicio.opciones.map((opc, idx) => {
                    const isCorrect = opc === ejercicio.respuesta;
                    return (
                      <li key={idx} className="mb-2 fs-5" style={{ color: isCorrect ? '#48e5e5' : '#a0aec0', fontWeight: isCorrect ? 'bold' : 'normal' }}>
                        {['A', 'B', 'C', 'D'][idx]}) {opc} 
                        {isCorrect && <span className="ms-2">(Correcta)</span>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }
}

export default ExView;