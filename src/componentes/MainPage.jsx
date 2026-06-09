import React from 'react';
import {Routes, Route} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';

class MainPage extends React.Component{
    render(){
        return(
            <div>
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                </Routes>
            </div>
        )
    }
} 
export default MainPage;