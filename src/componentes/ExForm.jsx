import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ExChart from './ExChart.jsx';

class ExForm extends React.Component {
  constructor(props) {
    super(props);
    const ej = props.ejercicio || { id: '', titulo: '', categoria: 'Normal', enunciado: '', parametros: 'media:0, desv:1', opciones: ['', '', '', ''], respuesta: '' };
    
    let val1 = '0'; let val2 = '1';
    
    // Parseo inteligente inicial dependiendo de la categoría cargada
    if (ej.categoria === 'Normal') {
      val1 = (ej.parametros.match(/media:\s*([\d.-]+)/i) || [])[1] || '0';
      val2 = (ej.parametros.match(/desv:\s*([\d.-]+)/i) || [])[1] || '1';
    } else if (ej.categoria === 'Binomial') {
      val1 = (ej.parametros.match(/n:\s*([\d.-]+)/i) || [])[1] || '10';
      val2 = (ej.parametros.match(/p:\s*([\d.-]+)/i) || [])[1] || '0.5';
    } else if (ej.categoria === 'Poisson') {
      val1 = (ej.parametros.match(/lam:\s*([\d.-]+)/i) || [])[1] || '5';
      val2 = ''; // Poisson solo necesita Lambda
    } else if (ej.categoria === 'Geometrica') {
      val1 = (ej.parametros.match(/p:\s*([\d.-]+)/i) || [])[1] || '0.5';
      val2 = ''; // Geométrica solo necesita la probabilidad
    } else if (ej.categoria === 'Histograma' || ej.categoria === 'Poligono') {
      val1 = (ej.parametros.match(/cx:\s*([\w|.-]+)/i) || [])[1] || '10|20|30';
      val2 = (ej.parametros.match(/f:\s*([\w|.-]+)/i) || [])[1] || '5|15|8';
    }

    this.state = { ...ej, paramVal1: val1, paramVal2: val2 };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleCategoriaChange = (e) => {
    const cat = e.target.value;
    let def1 = '', def2 = '', defStr = '';
    
    if (cat === 'Normal') { def1 = '0'; def2 = '1'; defStr = `media:${def1}, desv:${def2}`; }
    else if (cat === 'Binomial') { def1 = '10'; def2 = '0.5'; defStr = `n:${def1}, p:${def2}`; }
    else if (cat === 'Poisson') { def1 = '5'; def2 = ''; defStr = `lam:${def1}`; }
    else if (cat === 'Geometrica') { def1 = '0.5'; def2 = ''; defStr = `p:${def1}`; }
    else if (cat === 'Histograma' || cat === 'Poligono') { def1 = '10|20|30'; def2 = '5|15|8'; defStr = `cx:${def1}, f:${def2}`; }

    this.setState({ categoria: cat, paramVal1: def1, paramVal2: def2, parametros: defStr });
  }

  handleParamChange = (name, value) => {
    this.setState({ [name]: value }, () => {
      const { categoria, paramVal1, paramVal2 } = this.state;
      let str = '';
      if (categoria === 'Normal') str = `media:${paramVal1}, desv:${paramVal2}`;
      else if (categoria === 'Binomial') str = `n:${paramVal1}, p:${paramVal2}`;
      else if (categoria === 'Poisson') str = `lam:${paramVal1}`;
      else if (categoria === 'Geometrica') str = `p:${paramVal1}`;
      else if (categoria === 'Histograma' || categoria === 'Poligono') str = `cx:${paramVal1}, f:${paramVal2}`;
      
      this.setState({ parametros: str });
    });
  }

  handleOpcionChange = (index, value) => {
    const nuevasOpciones = [...this.state.opciones];
    nuevasOpciones[index] = value;
    this.setState({ opciones: nuevasOpciones });
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const estadoGuardar = { ...this.state };
    delete estadoGuardar.paramVal1;
    delete estadoGuardar.paramVal2;
    this.props.onSave(estadoGuardar);
  }

  // Helper para decidir si mostrar o no el segundo campo y qué etiquetas poner
  getLabels() {
    const { categoria } = this.state;
    if (categoria === 'Normal') return { l1: 'Media (μ)', l2: 'Desviación (σ)', show2: true, type: 'number' };
    if (categoria === 'Binomial') return { l1: 'Ensayos (n)', l2: 'Prob. Éxito (p)', show2: true, type: 'number' };
    if (categoria === 'Poisson') return { l1: 'Tasa (λ)', l2: '', show2: false, type: 'number' };
    if (categoria === 'Geometrica') return { l1: 'Prob. Éxito (p)', l2: '', show2: false, type: 'number' };
    if (categoria === 'Histograma' || categoria === 'Poligono') return { l1: 'Clases (separadas por |)', l2: 'Frecuencias (separadas por |)', show2: true, type: 'text' };
    return { l1: 'Var 1', l2: 'Var 2', show2: true, type: 'text' };
  }

  render() {
    const isEdit = this.state.id !== '';
    const { categoria, paramVal1, paramVal2, parametros } = this.state;
    const labels = this.getLabels();

    return (
      <div className="container py-5 d-flex justify-content-center">
        <div className="p-4 rounded-5 w-100" style={{ maxWidth: '1000px', backgroundColor: 'rgba(10, 17, 40, 0.75)', backdropFilter: 'blur(10px)', border: '2px solid #225ce8', boxShadow: '0 8px 32px rgba(34, 92, 232, 0.35)' }}>
          <h2 className="fw-bold mb-4" style={{ color: '#48e5e5' }}>
            {isEdit ? 'Modificar Ejercicio' : 'Crear Nuevo Ejercicio'}
          </h2>

          <div className="row g-4">
            <div className="col-lg-7">
              <form onSubmit={this.handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-8">
                    <label className="fw-bold mb-1" style={{ color: '#48e5e5' }}>Título</label>
                    <input type="text" name="titulo" value={this.state.titulo} onChange={this.handleChange} className="form-control rounded-4 stat-input" required />
                  </div>
                  <div className="col-md-4">
                    <label className="fw-bold mb-1" style={{ color: '#48e5e5' }}>Modelo</label>
                    <select name="categoria" value={categoria} onChange={this.handleCategoriaChange} className="form-control rounded-4 stat-input" required>
                      <option value="Normal">Dist. Normal</option>
                      <option value="Binomial">Dist. Binomial</option>
                      <option value="Poisson">Dist. Poisson</option>
                      <option value="Geometrica">Dist. Geométrica</option>
                      <option value="Histograma">Histograma (Tabla)</option>
                      <option value="Poligono">Polígono de Frecuencias</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="fw-bold mb-1" style={{ color: '#48e5e5' }}>Enunciado</label>
                    <textarea name="enunciado" value={this.state.enunciado} onChange={this.handleChange} className="form-control rounded-4 stat-input" rows="2" required></textarea>
                  </div>

                  <div className={labels.show2 ? "col-6" : "col-12"}>
                    <label className="fw-bold mb-1" style={{ color: '#e8225c' }}>{labels.l1}</label>
                    <input type={labels.type} step="any" value={paramVal1} onChange={(e) => this.handleParamChange('paramVal1', e.target.value)} className="form-control rounded-4 stat-input" required />
                  </div>
                  {labels.show2 && (
                    <div className="col-6">
                      <label className="fw-bold mb-1" style={{ color: '#e8225c' }}>{labels.l2}</label>
                      <input type={labels.type} step="any" value={paramVal2} onChange={(e) => this.handleParamChange('paramVal2', e.target.value)} className="form-control rounded-4 stat-input" required />
                    </div>
                  )}

                  {/* Opciones y Respuestas omitidas por brevedad en este snippet, pero usa el mismo bloque que ya tenías */}
                  <div className="col-12 mt-3 pt-3" style={{ borderTop: '1px dashed rgba(72, 229, 229, 0.3)' }}>
                    <label className="fw-bold mb-2 fs-6" style={{ color: '#a855f7' }}>Opciones</label>
                    <div className="row g-2">
                      {this.state.opciones.map((opc, i) => (
                        <div className="col-6" key={i}>
                          <input type="text" value={opc} onChange={(e) => this.handleOpcionChange(i, e.target.value)} className="form-control rounded-4 stat-input form-control-sm" placeholder={`Opción ${['A','B','C','D'][i]}`} required />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-12">
                    <select name="respuesta" value={this.state.respuesta} onChange={this.handleChange} className="form-control rounded-4 stat-input fw-bold mt-2" style={{ color: '#a855f7' }} required>
                      <option value="">Selecciona la correcta...</option>
                      {this.state.opciones.map((opc, i) => (opc && <option key={i} value={opc}>{opc}</option>))}
                    </select>
                  </div>
                </div>

                <div className="d-flex justify-content-between mt-4">
                  <button type="button" onClick={this.props.onCancel} className="btn px-4 fw-bold rounded-5" style={{ border: '2px solid #e8225c', color: '#e8225c', background: 'transparent' }}>Cancelar</button>
                  <button type="submit" className="btn px-5 fw-bold rounded-5 stat-btn">Guardar</button>
                </div>
              </form>
            </div>

            <div className="col-lg-5 d-flex flex-column">
              <h5 className="fw-bold text-center mb-3" style={{ color: '#a0aec0' }}>Vista Previa</h5>
              <div className="rounded-4 p-3 flex-grow-1" style={{ backgroundColor: 'rgba(5, 10, 23, 0.5)', border: '1px dashed rgba(72, 229, 229, 0.3)', minHeight: '250px' }}>
                <ExChart categoria={categoria} parametros={parametros} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ExForm;