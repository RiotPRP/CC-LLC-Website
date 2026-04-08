import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, Calendar, Zap } from 'lucide-react';

function ROICalculator({ buildConfig }) {
  const [assumptions, setAssumptions] = useState({
    hoursPerDay: 8,
    daysPerWeek: 5,
    gasCostPerTherm: 1.2,
    electricityCostPerKWh: 0.12,
    currentOvenAge: 10
  });

  const [roi, setRoi] = useState(null);

  useEffect(() => {
    calculateROI();
  }, [buildConfig, assumptions]);

  const calculateROI = () => {
    const features = buildConfig.additionalFeatures || [];
    
    // Base costs
    const ovenVolume = (buildConfig.length || 10) * (buildConfig.width || 8) * (buildConfig.height || 6);
    const basePrice = 15000 + (ovenVolume * 100); // Base estimate
    
    // Feature costs and savings
    let additionalCost = 0;
    let gasAnnualSavings = 0;
    let electricAnnualSavings = 0;
    let productivityGains = 0;
    
    const annualOperatingHours = assumptions.hoursPerDay * assumptions.daysPerWeek * 52;
    const baseGasConsumption = ovenVolume * 0.5 * annualOperatingHours; // therms/year
    const baseElectricConsumption = ovenVolume * 0.3 * annualOperatingHours; // kWh/year
    
    features.forEach(feature => {
      switch(feature) {
        case 'variable-speed-fan':
          additionalCost += 2500;
          electricAnnualSavings += baseElectricConsumption * 0.15;
          break;
        case 'insulated-walls':
          additionalCost += 4000;
          gasAnnualSavings += baseGasConsumption * 0.40;
          break;
        case 'heat-recovery':
          additionalCost += 8000;
          gasAnnualSavings += baseGasConsumption * 0.25;
          break;
        case 'modular-plenum':
          additionalCost += 3500;
          gasAnnualSavings += baseGasConsumption * 0.20;
          break;
        case 'quick-seal-doors':
          additionalCost += 5000;
          gasAnnualSavings += baseGasConsumption * 0.10;
          productivityGains += 2000; // Faster cycle times
          break;
        case 'smart-batch':
          additionalCost += 2000;
          productivityGains += 3000; // Better utilization
          break;
        case 'thermal-mass':
          additionalCost += 3000;
          gasAnnualSavings += baseGasConsumption * 0.12;
          break;
        case 'catalytic-burner':
          additionalCost += 4500;
          gasAnnualSavings += baseGasConsumption * 0.15;
          break;
        default:
          break;
      }
    });
    
    // Conveyor tubes cost
    const tubeCount = parseInt(buildConfig.conveyorTubes) || 0;
    additionalCost += tubeCount * 1500;
    
    // Fuel type adjustment
    if (buildConfig.fuelType === 'propane') {
      additionalCost += 1200; // Propane conversion kit
    }
    
    const totalInvestment = basePrice + additionalCost;
    const annualGasSavingsDollars = gasAnnualSavings * assumptions.gasCostPerTherm;
    const annualElectricSavingsDollars = electricAnnualSavings * assumptions.electricityCostPerKWh;
    const totalAnnualSavings = annualGasSavingsDollars + annualElectricSavingsDollars + productivityGains;
    
    const paybackYears = totalAnnualSavings > 0 ? totalInvestment / totalAnnualSavings : 0;
    const fiveYearSavings = (totalAnnualSavings * 5) - totalInvestment;
    const tenYearSavings = (totalAnnualSavings * 10) - totalInvestment;
    
    setRoi({
      totalInvestment,
      annualSavings: totalAnnualSavings,
      gasSavings: annualGasSavingsDollars,
      electricSavings: annualElectricSavingsDollars,
      productivityGains,
      paybackYears,
      fiveYearSavings,
      tenYearSavings,
      co2Reduction: gasAnnualSavings * 11.7 // lbs of CO2 per therm
    });
  };

  if (!roi) return null;

  return (
    <div className="section-border metal-texture p-8 mt-8">
      <h3 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}>
        <TrendingUp className="w-6 h-6" />
        Return on Investment Analysis
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white border-2 border-black p-4">
          <DollarSign className="w-8 h-8 mb-2" style={{ color: "#FF6600" }} />
          <p className="spec-label mb-1">Total Investment</p>
          <p className="text-2xl font-bold" style={{ color: "#000000" }}>
            ${roi.totalInvestment.toLocaleString()}
          </p>
        </div>

        <div className="bg-white border-2 border-black p-4">
          <Zap className="w-8 h-8 mb-2" style={{ color: "#FF6600" }} />
          <p className="spec-label mb-1">Annual Savings</p>
          <p className="text-2xl font-bold" style={{ color: "#000000" }}>
            ${roi.annualSavings.toLocaleString()}
          </p>
        </div>

        <div className="bg-white border-2 border-black p-4">
          <Calendar className="w-8 h-8 mb-2" style={{ color: "#FF6600" }} />
          <p className="spec-label mb-1">Payback Period</p>
          <p className="text-2xl font-bold" style={{ color: "#000000" }}>
            {roi.paybackYears > 0 ? `${roi.paybackYears.toFixed(1)} yrs` : 'N/A'}
          </p>
        </div>

        <div className="bg-white border-2 border-black p-4">
          <TrendingUp className="w-8 h-8 mb-2" style={{ color: "#FF6600" }} />
          <p className="spec-label mb-1">10-Year Net Gain</p>
          <p className="text-2xl font-bold" style={{ color: roi.tenYearSavings >= 0 ? "#00AA00" : "#000000" }}>
            ${roi.tenYearSavings.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-black p-4">
          <p className="text-xs font-bold mb-2" style={{ color: "#FF6600" }}>GAS SAVINGS</p>
          <p className="text-xl font-bold" style={{ color: "#000000" }}>
            ${roi.gasSavings.toLocaleString()}/year
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-black p-4">
          <p className="text-xs font-bold mb-2" style={{ color: "#FF6600" }}>ELECTRIC SAVINGS</p>
          <p className="text-xl font-bold" style={{ color: "#000000" }}>
            ${roi.electricSavings.toLocaleString()}/year
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-black p-4">
          <p className="text-xs font-bold mb-2" style={{ color: "#FF6600" }}>PRODUCTIVITY GAINS</p>
          <p className="text-xl font-bold" style={{ color: "#000000" }}>
            ${roi.productivityGains.toLocaleString()}/year
          </p>
        </div>
      </div>

      <div className="bg-black text-white p-4">
        <p className="text-sm">
          <span style={{ color: "#FF6600" }}>Environmental Impact:</span> Your configuration will reduce CO2 emissions by approximately{' '}
          <strong>{roi.co2Reduction.toLocaleString()} lbs/year</strong> compared to standard ovens.
        </p>
      </div>

      <div className="mt-4">
        <details className="cursor-pointer">
          <summary className="font-bold text-sm" style={{ color: "#000000" }}>Adjust Assumptions</summary>
          <div className="grid md:grid-cols-2 gap-3 mt-3">
            <div>
              <label className="text-xs font-bold block mb-1" style={{ color: "#000000" }}>Hours/Day</label>
              <input
                type="number"
                value={assumptions.hoursPerDay}
                onChange={(e) => setAssumptions({...assumptions, hoursPerDay: parseFloat(e.target.value)})}
                className="w-full bg-white border-2 border-black p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1" style={{ color: "#000000" }}>Days/Week</label>
              <input
                type="number"
                value={assumptions.daysPerWeek}
                onChange={(e) => setAssumptions({...assumptions, daysPerWeek: parseFloat(e.target.value)})}
                className="w-full bg-white border-2 border-black p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1" style={{ color: "#000000" }}>Gas Cost ($/therm)</label>
              <input
                type="number"
                step="0.1"
                value={assumptions.gasCostPerTherm}
                onChange={(e) => setAssumptions({...assumptions, gasCostPerTherm: parseFloat(e.target.value)})}
                className="w-full bg-white border-2 border-black p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1" style={{ color: "#000000" }}>Electric Cost ($/kWh)</label>
              <input
                type="number"
                step="0.01"
                value={assumptions.electricityCostPerKWh}
                onChange={(e) => setAssumptions({...assumptions, electricityCostPerKWh: parseFloat(e.target.value)})}
                className="w-full bg-white border-2 border-black p-2 text-sm"
              />
            </div>
          </div>
        </details>
      </div>
    </div>
  );
}

export default ROICalculator;
