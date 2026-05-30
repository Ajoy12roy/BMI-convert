'use client';

import { useState, useMemo } from 'react';
import styles from './BMICalculator.module.css';

type Unit = 'metric' | 'imperial';

interface BMIResult {
  value: number;
  category: string;
  color: string;
  advice: string;
}

export default function BMICalculator() {
  const [unit, setUnit] = useState<Unit>('metric');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [heightFt, setHeightFt] = useState('');
  const [heightIn, setHeightIn] = useState('');
  const [weightLb, setWeightLb] = useState('');
  const [result, setResult] = useState<BMIResult | null>(null);
  const [error, setError] = useState('');

  const getCategory = (bmi: number): Omit<BMIResult, 'value'> => {
    if (bmi < 18.5) {
      return {
        category: 'Underweight',
        color: '#00bfff',
        advice: 'You may need to gain some weight. Consider consulting a nutritionist for a balanced meal plan rich in proteins and healthy fats.',
      };
    }
    if (bmi < 25) {
      return {
        category: 'Normal Weight',
        color: '#00ff7f',
        advice: 'Excellent! You have a healthy weight. Maintain your lifestyle with balanced nutrition and regular exercise.',
      };
    }
    if (bmi < 30) {
      return {
        category: 'Overweight',
        color: '#ffd700',
        advice: 'You are slightly above the healthy range. Focus on regular physical activity and a balanced diet to reach your ideal weight.',
      };
    }
    if (bmi < 35) {
      return {
        category: 'Obese Class I',
        color: '#ff8c00',
        advice: 'Consider lifestyle changes including diet adjustments and exercise. Consult a healthcare provider for personalized guidance.',
      };
    }
    return {
      category: 'Obese Class II+',
      color: '#ff0080',
      advice: 'It is strongly recommended to seek medical advice for a tailored weight management plan and health assessment.',
    };
  };

  const calculate = () => {
    setError('');
    let bmi = 0;

    if (unit === 'metric') {
      const h = parseFloat(heightCm);
      const w = parseFloat(weightKg);
      if (!h || !w || h <= 0 || w <= 0) {
        setError('Please enter valid height and weight values.');
        setResult(null);
        return;
      }
      if (h < 50 || h > 300) {
        setError('Height must be between 50 and 300 cm.');
        setResult(null);
        return;
      }
      if (w < 10 || w > 500) {
        setError('Weight must be between 10 and 500 kg.');
        setResult(null);
        return;
      }
      const meters = h / 100;
      bmi = w / (meters * meters);
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inch = parseFloat(heightIn) || 0;
      const lb = parseFloat(weightLb);
      if ((!ft && !inch) || !lb || lb <= 0) {
        setError('Please enter valid height and weight values.');
        setResult(null);
        return;
      }
      const totalInches = ft * 12 + inch;
      if (totalInches < 20 || totalInches > 120) {
        setError('Height must be between 20 and 120 inches.');
        setResult(null);
        return;
      }
      if (lb < 20 || lb > 1100) {
        setError('Weight must be between 20 and 1100 lbs.');
        setResult(null);
        return;
      }
      bmi = (lb / (totalInches * totalInches)) * 703;
    }

    const rounded = Math.round(bmi * 10) / 10;
    const info = getCategory(rounded);
    setResult({ value: rounded, ...info });
  };

  const reset = () => {
    setHeightCm('');
    setWeightKg('');
    setHeightFt('');
    setHeightIn('');
    setWeightLb('');
    setResult(null);
    setError('');
  };

  // BMI pointer position on gauge (10 → 40 maps to 0% → 100%)
  const pointerLeft = useMemo(() => {
    if (!result) return 0;
    const clamped = Math.max(10, Math.min(40, result.value));
    return ((clamped - 10) / 30) * 100;
  }, [result]);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>BMI Calculator</h1>
      <p className={styles.subtitle}>Track your body mass index in style</p>

      <div className={styles.unitToggle}>
        <button
          className={`${styles.unitBtn} ${unit === 'metric' ? styles.unitBtnActive : ''}`}
          onClick={() => { setUnit('metric'); setResult(null); setError(''); }}
        >
          Metric (cm / kg)
        </button>
        <button
          className={`${styles.unitBtn} ${unit === 'imperial' ? styles.unitBtnActive : ''}`}
          onClick={() => { setUnit('imperial'); setResult(null); setError(''); }}
        >
          Imperial (ft / lb)
        </button>
      </div>

      {unit === 'metric' ? (
        <>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Height (cm)</label>
            <input
              type="number"
              className={styles.input}
              placeholder="e.g. 170"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Weight (kg)</label>
            <input
              type="number"
              className={styles.input}
              placeholder="e.g. 65"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
            />
          </div>
        </>
      ) : (
        <>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Height</label>
            <div className={styles.inputRow}>
              <input
                type="number"
                className={styles.input}
                placeholder="Feet"
                value={heightFt}
                onChange={(e) => setHeightFt(e.target.value)}
              />
              <input
                type="number"
                className={styles.input}
                placeholder="Inches"
                value={heightIn}
                onChange={(e) => setHeightIn(e.target.value)}
              />
            </div>
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Weight (lbs)</label>
            <input
              type="number"
              className={styles.input}
              placeholder="e.g. 150"
              value={weightLb}
              onChange={(e) => setWeightLb(e.target.value)}
            />
          </div>
        </>
      )}

      <div className={styles.buttonRow}>
        <button className={styles.calcBtn} onClick={calculate}>
          Calculate BMI
        </button>
        <button className={styles.resetBtn} onClick={reset}>
          Reset
        </button>
      </div>

      {error && <div className={styles.error}>⚠ {error}</div>}

      {result && (
        <div className={styles.result}>
          <div className={styles.bmiValue} style={{ color: result.color }}>
            {result.value}
          </div>
          <div className={styles.bmiLabel}>Your BMI</div>

          <div className={styles.gauge} style={{ color: result.color }}>
            <div
              className={styles.gaugePointer}
              style={{ left: `${pointerLeft}%` }}
            />
          </div>
          <div className={styles.gaugeLabels}>
            <span>10</span>
            <span>18.5</span>
            <span>25</span>
            <span>30</span>
            <span>40+</span>
          </div>

          <div
            className={styles.category}
            style={{ background: result.color, color: '#0a0a0f' }}
          >
            {result.category}
          </div>
          <p className={styles.advice} style={{ color: result.color }}>
            {result.advice}
          </p>
        </div>
      )}
    </div>
  );
}
