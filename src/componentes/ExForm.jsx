import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

class ExForm    extends React.Component {
  constructor(props) {
    super(props);
    // Agregamos un arreglo de opciones por defecto con 4 posiciones en blanco
    const ej = props.ejercicio || { id: '', titulo: '', categoria: '', enunciado: '', parametros: '', opciones: ['', '', '', ''], respuesta: '' };
    this.state = { ...ej };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleOpcionChange = (index, value) => {
    const nuevasOpciones = [...this.state.opciones];
    nuevasOpciones[index] = value;
    this.setState({ opciones: nuevasOpciones });
  }

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.onSave(this.state);
  }

  render() {
    const isEdit = this.state.id !== '';
    const glassStyle = {
      backgroundColor: 'rgba(10, 17, 40, 0.75)', backdropFilter: 'blur(10px)',
      border: '2px solid #225ce8', boxShadow: '0 8px 32px rgba(34, 92, 232, 0.35)'
    };

    return (
      <div className="container py-5 d-flex justify-content-center">
        <div className="p-5 rounded-5 w-100" style={{ maxWidth: '800px', ...glassStyle }}>
          
          <h2 className="fw-bold mb-4" style={{ color: '#48e5e5' }}>
            {isEdit ? '⚙️ Modificar Ejercicio' : '➕ Crear Nuevo Ejercicio'}
          </h2>

          <form onSubmit={this.handleSubmit}>
            <div className="row g-4">
              <div className="col-md-8">
                <label className="fw-bold mb-2" style={{ color: '#48e5e5' }}>Título del Ejercicio</label>
                <input type="text" name="titulo" value={this.state.titulo} onChange={this.handleChange} className="form-control rounded-4 stat-input" required />
              </div>
              <div className="col-md-4">
                <label className="fw-bold mb-2" style={{ color: '#48e5e5' }}>Categoría</label>
                <select name="categoria" value={this.state.categoria} onChange={this.handleChange} className="form-control rounded-4 stat-input" required>
                  <option value="">Selecciona...</option>
                  <option value="Probabilidad">Probabilidad</option>
                  <option value="Descriptiva">Descriptiva</option>
                  <option value="Inferencia">Inferencia</option>
                </select>
              </div>

              <div className="col-12">
                <label className="fw-bold mb-2" style={{ color: '#48e5e5' }}>Enunciado del Problema</label>
                <textarea name="enunciado" value={this.state.enunciado} onChange={this.handleChange} className="form-control rounded-4 stat-input" rows="3" required></textarea>
              </div>

              <div className="col-12">
                <label className="fw-bold mb-2" style={{ color: '#48e5e5' }}>Parámetros / Variables</label>
                <input type="text" name="parametros" value={this.state.parametros} onChange={this.handleChange} className="form-control rounded-4 stat-input" required />
              </div>

              {/* NUEVA SECCIÓN: Opciones Múltiples */}
              <div className="col-12 mt-4 pt-3" style={{ borderTop: '1px dashed rgba(72, 229, 229, 0.3)' }}>
                <label className="fw-bold mb-3 fs-5" style={{ color: '#e8225c' }}>Opciones de Respuesta</label>
                <div className="row g-3">
                  {this.state.opciones.map((opcion, index) => (
                    <div className="col-md-6" key={index}>
                      <input 
                        type="text" 
                        value={opcion} 
                        onChange={(e) => this.handleOpcionChange(index, e.target.value)} 
                        className="form-control rounded-4 stat-input" 
                        placeholder={`Opción ${index + 1}`} 
                        required 
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Selección de la respuesta correcta basada en lo que se escribió arriba */}
              <div className="col-12 mt-3">
                <label className="fw-bold mb-2" style={{ color: '#e8225c' }}>Selecciona cuál es la Correcta:</label>
                <select name="respuesta" value={this.state.respuesta} onChange={this.handleChange} className="form-control rounded-4 stat-input fw-bold" style={{ color: '#e8225c' }} required>
                  <option value="">Despliega para seleccionar...</option>
                  {this.state.opciones.map((opc, i) => (
                    opc && <option key={i} value={opc}>Opción {i + 1}: {opc}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-3 mt-5">
              <button type="button" onClick={this.props.onCancel} className="btn px-4 py-2 fw-bold rounded-5" style={{ border: '2px solid #e8225c', color: '#e8225c', backgroundColor: 'transparent' }}>
                Cancelar
              </button>
              <button type="submit" className="btn px-5 py-2 fw-bold rounded-5 stat-btn">
                {isEdit ? 'Guardar Cambios' : 'Crear Ejercicio'}
              </button>
            </div>
          </form>

        </div>
      </div>
    );
  }
}

export default ExForm;