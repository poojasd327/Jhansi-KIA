import React from 'react';
import Emi from '../components/emi.jsx';
import Hero from '../components/hero';
const EmiCalculator = () => {
    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)',
            padding: '2rem 1rem'
        }}>
            <Emi />
        </div>
    );
};

export default EmiCalculator;