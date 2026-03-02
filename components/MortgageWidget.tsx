import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

interface MortgageWidgetProps {
  price: number;
  currency: string;
}

export function MortgageWidget({ price, currency }: MortgageWidgetProps) {
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(4.24);
  const [loanPeriod, setLoanPeriod] = useState(25);

  const downPaymentAmount = (price * downPaymentPercent) / 100;
  const loanAmount = price - downPaymentAmount;
  const monthlyInterest = interestRate / 100 / 12;
  const numberOfPayments = loanPeriod * 12;

  const monthlyPayment = 
    (loanAmount * monthlyInterest * Math.pow(1 + monthlyInterest, numberOfPayments)) / 
    (Math.pow(1 + monthlyInterest, numberOfPayments) - 1);

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-blue-50 rounded-lg text-brand-600">
            <Calculator size={24} />
        </div>
        <h3 className="font-bold text-lg text-gray-900 font-serif">Mortgage Calculator</h3>
      </div>

      <div className="bg-blue-100/50 rounded-xl p-4 text-center mb-8 border border-blue-200">
        <p className="text-blue-600 text-sm font-medium mb-1">Estimated Monthly Payment</p>
        <p className="text-3xl font-bold text-blue-700 font-serif">
          {currency} {new Intl.NumberFormat('en-AE').format(Math.round(monthlyPayment))}
        </p>
      </div>

      <div className="space-y-6">
        {/* Down Payment */}
        <div>
          <div className="flex justify-between text-sm font-bold text-gray-700 mb-2">
            <span>Down Payment ({downPaymentPercent}%)</span>
            <span>{currency} {new Intl.NumberFormat('en-AE', { notation: "compact" }).format(downPaymentAmount)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="80"
            value={downPaymentPercent}
            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
          />
        </div>

        {/* Interest Rate */}
        <div>
          <div className="flex justify-between text-sm font-bold text-gray-700 mb-2">
            <span>Interest Rate ({interestRate}%)</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
          />
        </div>

        {/* Loan Period */}
        <div>
          <div className="flex justify-between text-sm font-bold text-gray-700 mb-2">
            <span>Loan Period ({loanPeriod} Years)</span>
          </div>
          <input
            type="range"
            min="5"
            max="30"
            value={loanPeriod}
            onChange={(e) => setLoanPeriod(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
          />
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-gray-100 text-center">
        <p className="text-[10px] text-gray-400">
          * This is an estimate only. Actual rates may vary by bank.
        </p>
      </div>
    </div>
  );
}
