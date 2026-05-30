'use client';

import { useState } from 'react';
import styles from './UnitConverter.module.css';

type ConversionType =
  | 'cm-to-ftin'
  | 'ftin-to-cm'
  | 'in-to-cm'
  | 'cm-to-in'
  | 'kg-to-lb'
  | 'lb-to-kg';

interface Option {
  key: ConversionType;
  label: string;
}

const OPTIONS: Option[] = [
  { key: 'cm-to-ftin', label: 'cm → ft / in' },
  { key: 'ftin-to-cm', label: 'ft / in → cm' },
  { key: 'in-to-cm', label: 'inch → cm' },
  { key: 'cm-to-in', label: 'cm → inch' },
  { key: 'kg-to-lb', label: 'kg → lb' },
  { key: 'lb-to-kg', label: 'lb → kg' },
];

export default function UnitConverter() {
  const [type, setType] = useState<ConversionType>('cm-to-ftin');
  const [a, setA] = useState('');
  const [b, setB] = useState(''); // used for inches in ft+in mode
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const needsTwoInputs = type === 'ftin-to-cm';

  const convert = () => {
    setError('');
    setResult('');

    const valA = parseFloat(a);
    const valB = parseFloat(b);

    if (needsTwoInputs) {
      const ft = isNaN(valA) ? 0 : valA;
      const inch = isNaN(valB) ? 0 : valB;
      if (ft === 0 && inch === 0) {
        setError('Please enter feet and/or inches.');
        return;
      }
      const cm = (ft * 12 + inch) * 2.54;
      setResult(`${cm.toFixed(2)} cm`);
      return;
    }

    if (isNaN(valA) || valA < 0) {
      setError('Please enter a valid positive number.');
      return;
    }

    switch (type) {
      case 'cm-to-ftin': {
        const totalIn = valA / 2.54;
        const ft = Math.floor(totalIn / 12);
        const inch = +(totalIn - ft * 12).toFixed(2);
        setResult(`${ft} ft ${inch} in`);
        break;
      }
      case 'in-to-cm':
        setResult(`${(valA * 2.54).toFixed(2)} cm`);
        break;
      case 'cm-to-in':
        setResult(`${(valA / 2.54).toFixed(2)} in`);
        break;
      case 'kg-to-lb':
        setResult(`${(valA * 2.20462).toFixed(2)} lb`);
        break;
      case 'lb-to-kg':
        setResult(`${(valA / 2.20462).toFixed(2)} kg`);
        break;
    }
  };

  const reset = () => {
    setA('');
    setB('');
    setResult('');
    setError('');
  };

  const onTypeChange = (t: ConversionType) => {
    setType(t);
    setA('');
    setB('');
    setResult('');
    setError('');
  };

  // dynamic placeholders
  const placeholderA = (() => {
    switch (type) {
      case 'cm-to-ftin':
      case 'cm-to-in':
        return 'Centimeters';
      case 'ftin-to-cm':
        return 'Feet';
      case 'in-to-cm':
        return 'Inches';
      case 'kg-to-lb':
        return 'Kilograms';
      case 'lb-to-kg':
        return 'Pounds';
    }
  })();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Unit Converter</h1>
      <p className={styles.subtitle}>Quick conversions for BMI inputs</p>

      <div className={styles.inputGroup}>
        <label className={styles.label}>Conversion Type</label>
        <select
          className={styles.select}
          value={type}
          onChange={(e) => onTypeChange(e.target.value as ConversionType)}
        >
          {OPTIONS.map((o) => (
            <option key={o.key} value={o.key}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.label}>Value</label>
        {needsTwoInputs ? (
          <div className={styles.inputRow}>
            <input
              type="number"
              className={styles.input}
              placeholder="Feet"
              value={a}
              onChange={(e) => setA(e.target.value)}
            />
            <input
              type="number"
              className={styles.input}
              placeholder="Inches"
              value={b}
              onChange={(e) => setB(e.target.value)}
            />
          </div>
        ) : (
          <input
            type="number"
            className={styles.input}
            placeholder={placeholderA}
            value={a}
            onChange={(e) => setA(e.target.value)}
          />
        )}
      </div>

      <div className={styles.buttonRow}>
        <button className={styles.convertBtn} onClick={convert}>
          Convert
        </button>
        <button className={styles.resetBtn} onClick={reset}>
          Reset
        </button>
      </div>

      {error && <div className={styles.error}>⚠ {error}</div>}

      {result && (
        <div className={styles.result}>
          <div className={styles.resultLabel}>Result</div>
          <div className={styles.resultValue}>{result}</div>
        </div>
      )}

      <div className={styles.refBox}>
        <div className={styles.refTitle}>Quick Reference</div>
        <ul className={styles.refList}>
          <li>1 inch = 2.54 cm</li>
          <li>1 foot = 30.48 cm</li>
          <li>1 kg = 2.20462 lb</li>
          <li>1 lb = 0.45359 kg</li>
        </ul>
      </div>
    </div>
  );
}
