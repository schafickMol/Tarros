import { useState } from 'react';

export default function PedidosYaIcon({ className = 'w-5 h-5' }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span className="font-black text-xs tracking-tight">PY</span>
    );
  }

  return (
    <img
      src="/images/pedidosya.png"
      alt="PedidosYa"
      onError={() => setImgError(true)}
      className={`${className} object-contain shrink-0`}
    />
  );
}