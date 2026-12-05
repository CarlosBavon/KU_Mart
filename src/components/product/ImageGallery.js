import { useState } from 'react';
import Icon from '../common/Icon';

// images: [{ tone, src? }]. With a real `src` it shows the photo, otherwise the tinted placeholder + icon.
export default function ImageGallery({ images, icon, badge, alt }) {
  const [active, setActive] = useState(0);
  const cur = images[active];
  return (
    <div className="pd-gallery">
      <div className={`pd-main tone-${cur.tone}`}>
        {badge && <span className="pd-badge">{badge}</span>}
        {cur.src ? <img src={cur.src} alt={alt} /> : <Icon name={icon} size={150} stroke={1.5} className="pd-main-icon" />}
      </div>
      <div className="pd-thumbs">
        {images.map((im, i) => (
          <button key={i} type="button" className={`pd-thumb tone-${im.tone}${i === active ? ' on' : ''}`}
            onClick={() => setActive(i)} aria-label={`Photo ${i + 1}`} aria-pressed={i === active}>
            {im.src && <img src={im.src} alt="" />}
          </button>
        ))}
      </div>
    </div>
  );
}
