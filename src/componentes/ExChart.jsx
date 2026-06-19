import React from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, LineChart, Line, 
  XAxis, YAxis, CartesianGrid, Tooltip 
} from 'recharts';

class ExChart extends React.Component {
  
  // Datos simulados para una Campana de Gauss (Probabilidad / Normal)
  dataNormal = [
    { x: '-3σ', val: 0.01 }, { x: '-2σ', val: 0.05 }, { x: '-1σ', val: 0.24 },
    { x: 'μ', val: 0.40 }, { x: '1σ', val: 0.24 }, { x: '2σ', val: 0.05 }, { x: '3σ', val: 0.01 }
  ];

  // Datos simulados para Percentiles (Estadística Descriptiva)
  dataDescriptiva = [
    { name: 'P25', valor: 45 }, { name: 'P50 (Mediana)', valor: 60 },
    { name: 'P75', valor: 75 }, { name: 'P85', valor: 85 }, { name: 'Max', valor: 95 }
  ];

  // Datos simulados para Inferencia / Regresión
  dataInferencia = [
    { muestra: 'M1', error: 1.2 }, { muestra: 'M2', error: 0.8 },
    { muestra: 'M3', error: 1.5 }, { muestra: 'M4', error: 0.5 }, { muestra: 'M5', error: 0.9 }
  ];

  // Configuración del Tooltip oscuro para que combine con el diseño
  CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 rounded-3" style={{ backgroundColor: 'rgba(10, 17, 40, 0.9)', border: `1px solid ${payload[0].color}` }}>
          <p className="m-0 text-light fw-bold">{label}: {payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  render() {
    const { categoria } = this.props;

    // --- GRÁFICA DE PROBABILIDAD (Área / Campana) ---
    if (categoria === 'Probabilidad') {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={this.dataNormal} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorNormal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#48e5e5" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#48e5e5" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis dataKey="x" stroke="#a0aec0" fontSize={12} tickLine={false} />
            <YAxis stroke="#a0aec0" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={this.CustomTooltip} />
            <Area type="monotone" dataKey="val" stroke="#48e5e5" strokeWidth={3} fillOpacity={1} fill="url(#colorNormal)" />
          </AreaChart>
        </ResponsiveContainer>
      );
    }

    // --- GRÁFICA DESCRIPTIVA (Barras) ---
    if (categoria === 'Descriptiva') {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={this.dataDescriptiva} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis dataKey="name" stroke="#a0aec0" fontSize={11} tickLine={false} />
            <YAxis stroke="#a0aec0" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={this.CustomTooltip} />
            <Bar dataKey="valor" fill="#225ce8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      );
    }

    // --- GRÁFICA DE INFERENCIA (Líneas) ---
    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={this.dataInferencia} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
          <XAxis dataKey="muestra" stroke="#a0aec0" fontSize={12} tickLine={false} />
          <YAxis stroke="#a0aec0" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip content={this.CustomTooltip} />
          <Line type="monotone" dataKey="error" stroke="#e8225c" strokeWidth={3} dot={{ r: 4, fill: '#e8225c', strokeWidth: 2, stroke: '#0a1128' }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    );
  }
}

export default ExChart;