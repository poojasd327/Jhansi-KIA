import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './emi.css';
import Hero from '../components/hero';


import emiImage from '../assets/emi.png';


const useCurrencyFormatter = () => {
  const formatter = useMemo(() => new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  }), []);

  const formatCurrency = useCallback((amount) => {
    const num = parseFloat(amount);
    if (isNaN(num) || num === 0) return '0.00';
    return formatter.format(num);
  }, [formatter]);

  return formatCurrency;
};

// Custom hook for EMI calculation
const useEmiCalculator = () => {

  const heroContent = {
    title: "KIA Accessories",
    subtitle: "Enhance your driving experience with genuine KIA accessories",
  };

  const breadcrumbsAccessories = [
    { label: "Home", link: "/" },
    { label: "Accessories" },
  ];


  const calculateEmi = useCallback((principal, rate, months) => {
    if (principal <= 0 || months <= 0) return null;
    
    const monthlyRate = (rate / 12) / 100;
    const emiValue = principal * 
      monthlyRate * 
      Math.pow(1 + monthlyRate, months) / 
      (Math.pow(1 + monthlyRate, months) - 1);
    
    if (!isFinite(emiValue)) return null;
    
    return {
      emi: emiValue,
      totalPayment: emiValue * months,
      totalInterest: emiValue * months - principal
    };
  }, []);

  return calculateEmi;
};

// Main Component
const Emi = () => {
  const formatCurrency = useCurrencyFormatter();
  const calculateEmi = useEmiCalculator();
  
  const [formData, setFormData] = useState({
    showroomPrice: '',
    downPayment: '',
    loanAmount: '0',
    interestRate: 8,
    loanTenure: 12
  });
  
  const [results, setResults] = useState({
    emi: 0,
    totalInterest: 0,
    totalPayment: 0
  });
  
  const [isCalculated, setIsCalculated] = useState(false);

  // Auto-calculate loan amount
  useEffect(() => {
    const showroomPrice = parseFloat(formData.showroomPrice) || 0;
    const downPayment = parseFloat(formData.downPayment) || 0;
    const loanAmount = Math.max(0, showroomPrice - downPayment);
    
    setFormData(prev => ({
      ...prev,
      loanAmount: loanAmount.toFixed(2)
    }));
  }, [formData.showroomPrice, formData.downPayment]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('Rate') || name.includes('Tenure') 
        ? parseFloat(value) 
        : value
    }));
    setIsCalculated(false);
  }, []);

  const handleCalculate = useCallback(() => {
    const principal = parseFloat(formData.loanAmount) || 0;
    const rate = formData.interestRate || 0;
    const months = formData.loanTenure || 1;
    
    if (principal <= 0 || months <= 0) {
      alert('Please enter valid loan amount and tenure');
      return;
    }
    
    const calculated = calculateEmi(principal, rate, months);
    
    if (calculated) {
      setResults({
        emi: calculated.emi.toFixed(2),
        totalInterest: calculated.totalInterest.toFixed(2),
        totalPayment: calculated.totalPayment.toFixed(2)
      });
      setIsCalculated(true);
    } else {
      alert('Error calculating EMI. Please check your inputs.');
    }
  }, [formData, calculateEmi]);

  const handleReset = useCallback(() => {
    setFormData({
      showroomPrice: '',
      downPayment: '',
      loanAmount: '0',
      interestRate: 8,
      loanTenure: 12
    });
    setResults({ emi: 0, totalInterest: 0, totalPayment: 0 });
    setIsCalculated(false);
  }, []);

  return (<>
    <div className="emi-calculator-container">
      <div className="emi-wrapper">
        <div className="emi-header">
          <h2 className="emi-title">EMI Calculator</h2>
          <p className="emi-subtitle">
            Calculate your Equated Monthly Installment (EMI) for vehicle loans, 
            home loans, or personal loans
          </p>
        </div>

        <div className="emi-main-content">
          {/* Left side - Form */}
          <div className="emi-form-section">
            <div className="emi-form-container">
              <div className="emi-form-card">
                <form className="emi-form" onSubmit={(e) => e.preventDefault()}>
                  {/* Row 1: Showroom Price and Down Payment */}
                  <div className="form-row" style={{ marginBottom: '20px' }}>
                    <div className="form-group">
                      <label className="form-label">Showroom Price (₹)*</label>
                      <input
                        type="number"
                        name="showroomPrice"
                        value={formData.showroomPrice}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="0.00"
                        min="0"
                        step="1000"
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Down Payment (₹)*</label>
                      <input
                        type="number"
                        name="downPayment"
                        value={formData.downPayment}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="0.00"
                        min="0"
                        step="1000"
                        required
                      />
                    </div>
                  </div>

                  {/* Row 2: Loan Amount - Full width */}
                  <div className="form-row full-width" style={{ marginBottom: '20px' }}>
                    <div className="form-group full-width">
                      <label className="form-label">Loan Amount (₹)</label>
                      <input
                        type="text"
                        value={formatCurrency(formData.loanAmount)}
                        className="form-input readonly"
                        readOnly
                        aria-readonly="true"
                      />
                    </div>
                  </div>

                  {/* Row 3: Interest Rate Slider */}
                  <div className="form-row full-width" style={{ marginBottom: '25px' }}>
                    <div className="form-group full-width">
                      <label className="form-label">
                        Interest Rate: {formData.interestRate}%
                      </label>
                      <input
                        type="range"
                        name="interestRate"
                        min="0"
                        max="25"
                        step="0.1"
                        value={formData.interestRate}
                        onChange={handleChange}
                        className="range-slider-input"
                      />
                      <div className="slider-limits">
                        <span>0%</span>
                        <span>25%</span>
                      </div>
                    </div>
                  </div>

                  {/* Row 4: Loan Tenure Slider */}
                  <div className="form-row full-width" style={{ marginBottom: '30px' }}>
                    <div className="form-group full-width">
                      <label className="form-label">
                        Loan Tenure: {formData.loanTenure} Months
                      </label>
                      <input
                        type="range"
                        name="loanTenure"
                        min="4"
                        max="84"
                        step="1"
                        value={formData.loanTenure}
                        onChange={handleChange}
                        className="range-slider-input"
                      />
                      <div className="slider-limits">
                        <span>4 Months</span>
                        <span>84 Months</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="form-row button-row" style={{ marginBottom: '30px' }}>
                    <div className="form-group">
                      <button 
                        type="button" 
                        className="submit-btn"
                        onClick={handleCalculate}
                      >
                        Calculate EMI
                      </button>
                    </div>
                    <div className="form-group">
                      <button 
                        type="button" 
                        className="submit-btn reset-btn"
                        onClick={handleReset}
                      >
                        Reset
                      </button>
                    </div>
                  </div>

                  {/* Results Display */}
                  {isCalculated && (
                    <div className="emi-results-section">
                      <div className="form-row" style={{ marginBottom: '20px' }}>
                        <div className="form-group full-width">
                          <div className="result-display">
                            <div className="result-label">Monthly EMI</div>
                            <div className="result-amount">₹ {formatCurrency(results.emi)}</div>
                            <div className="result-hint">Your estimated monthly payment</div>
                          </div>
                        </div>
                      </div>

                      {/* Loan Breakdown */}
                      <div className="loan-breakdown">
                        <h4 className="breakdown-title">Loan Breakdown</h4>
                        <div className="breakdown-grid">
                          <div className="breakdown-item">
                            <div className="breakdown-label">Principal Amount</div>
                            <div className="breakdown-value">₹ {formatCurrency(formData.loanAmount)}</div>
                          </div>
                          <div className="breakdown-item">
                            <div className="breakdown-label">Monthly EMI</div>
                            <div className="breakdown-value highlight">₹ {formatCurrency(results.emi)}</div>
                          </div>
                          <div className="breakdown-item">
                            <div className="breakdown-label">Total Interest</div>
                            <div className="breakdown-value">₹ {formatCurrency(results.totalInterest)}</div>
                          </div>
                          <div className="breakdown-item">
                            <div className="breakdown-label">Total Payment</div>
                            <div className="breakdown-value">₹ {formatCurrency(results.totalPayment)}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="emi-image-section">
            <div className="image-container">
              <img 
                src={emiImage}
                alt="EMI Calculation Illustration"
                className="emi-illustration"
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                  e.target.alt = "Finance illustration";
                }}
              />
            </div>
          </div>
        </div>

        {/* Tips Section - Separate 100% width section below */}
        <div className="emi-tips-section">
          <div className="tips-container">
            <div className="tips-header">
              <h3 className="tips-title">EMI Planning Tips</h3>
              <p className="tips-subtitle">Smart strategies for better loan management</p>
            </div>
            
            <div className="tips-grid">
              <div className="tip-item">
                <div className="tip-number">01</div>
                <div className="tip-content">
                  <h4>Higher Down Payment</h4>
                  <p>Aim for at least 20% down payment to reduce your loan amount and EMI burden.</p>
                </div>
              </div>
              
              <div className="tip-item">
                <div className="tip-number">02</div>
                <div className="tip-content">
                  <h4>Shorter Tenure</h4>
                  <p>Opt for shorter loan tenure to pay less interest overall, even if EMI is slightly higher.</p>
                </div>
              </div>
              
              <div className="tip-item">
                <div className="tip-number">03</div>
                <div className="tip-content">
                  <h4>Compare Interest Rates</h4>
                  <p>Always compare rates from multiple lenders - even 0.5% can save you thousands.</p>
                </div>
              </div>
              
              <div className="tip-item">
                <div className="tip-number">04</div>
                <div className="tip-content">
                  <h4>Check Prepayment Options</h4>
                  <p>Look for loans with flexible prepayment options to reduce interest burden.</p>
                </div>
              </div>
              
              <div className="tip-item">
                <div className="tip-number">05</div>
                <div className="tip-content">
                  <h4>Maintain Good Credit Score</h4>
                  <p>A credit score above 750 can help you negotiate better interest rates.</p>
                </div>
              </div>
              
              <div className="tip-item">
                <div className="tip-number">06</div>
                <div className="tip-content">
                  <h4>Factor All Costs</h4>
                  <p>Include processing fees, insurance, and other charges in your total cost calculation.</p>
                </div>
              </div>
              
              <div className="tip-item">
                <div className="tip-number">07</div>
                <div className="tip-content">
                  <h4>Emergency Fund First</h4>
                  <p>Ensure you have 3-6 months of expenses saved before committing to large EMIs.</p>
                </div>
              </div>
              
              <div className="tip-item">
                <div className="tip-number">08</div>
                <div className="tip-content">
                  <h4>Use Windfalls Wisely</h4>
                  <p>Use bonuses, tax refunds, or other windfalls to make lump sum payments.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div></>
  );
};

export default Emi;