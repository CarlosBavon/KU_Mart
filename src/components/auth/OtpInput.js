import { useRef } from 'react';

// 6-box one-time code input with paste, backspace and arrow-key support.
export default function OtpInput({ value, onChange, length = 6, disabled, invalid }) {
  const refs = useRef([]);
  const chars = Array.from({ length }, (_, i) => value[i] || '');

  const setAt = (i, ch) => {
    const next = chars.slice();
    next[i] = ch;
    onChange(next.join(''));
  };

  const handleChange = (i, e) => {
    const digits = e.target.value.replace(/\D/g, '');
    if (!digits) return setAt(i, '');
    if (digits.length > 1) {
      const next = chars.slice();
      digits.slice(0, length - i).split('').forEach((d, k) => { next[i + k] = d; });
      onChange(next.join(''));
      refs.current[Math.min(i + digits.length, length - 1)]?.focus();
      return;
    }
    setAt(i, digits);
    if (i < length - 1) refs.current[i + 1]?.focus();
  };

  const handleKey = (i, e) => {
    if (e.key === 'Backspace' && !chars[i] && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowRight' && i < length - 1) refs.current[i + 1]?.focus();
  };

  const handlePaste = (e) => {
    const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!digits) return;
    e.preventDefault();
    onChange(digits);
    refs.current[Math.min(digits.length, length - 1)]?.focus();
  };

  return (
    <div className={`otp${invalid ? ' invalid' : ''}`} onPaste={handlePaste}>
      {chars.map((c, i) => (
        <input key={i} ref={(el) => (refs.current[i] = el)} value={c} inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={length} disabled={disabled} aria-label={`Digit ${i + 1}`}
          onChange={(e) => handleChange(i, e)} onKeyDown={(e) => handleKey(i, e)} onFocus={(e) => e.target.select()} />
      ))}
    </div>
  );
}
