import { useState } from 'react';
import Icon from '../common/Icon';

export default function Field({ label, error, hint, type = 'text', id, ...rest }) {
  const [show, setShow] = useState(false);
  const isPw = type === 'password';
  return (
    <div className={`afield${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <div className="afield-box">
        <input id={id} type={isPw && show ? 'text' : type} aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined} {...rest} />
        {isPw && (
          <button type="button" className="afield-eye" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>
            <Icon name={show ? 'eyeoff' : 'eye'} size={20} />
          </button>
        )}
      </div>
      {error ? <span className="afield-err" id={`${id}-err`} role="alert">{error}</span> : hint ? <span className="afield-hint">{hint}</span> : null}
    </div>
  );
}
