import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

// Put your square logo at  public/logo.png  and it is used everywhere automatically.
// If the file is missing, the built-in bag icon is shown instead.
export default function Logo({ light = false, tagline = false, to = '/' }) {
  const [broken, setBroken] = useState(false);
  return (
    <Link to={to} className={`brand${light ? ' brand-light' : ''}`} aria-label="KU Mart home">
      {broken ? (
        <span className="brand-mark"><Icon name="bag" size={20} stroke={2} /></span>
      ) : (
        <img className="brand-img" src={`${process.env.PUBLIC_URL}/logo.png`} alt="" onError={() => setBroken(true)} />
      )}
      <span className="brand-text">
        <strong>KU Mart</strong>
        {tagline && <small>KENYATTA UNIVERSITY</small>}
      </span>
    </Link>
  );
}
