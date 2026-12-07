import React, { useEffect, useState } from 'react';

// Liga/desliga o aviso "update required for iFood". false = nao mostra.
export const AVISO_IFOOD_ATIVO = false;

// Aparece uma vez por sessao do navegador (fechou o navegador, aparece de novo).
const CHAVE = 'topracoes_aviso_ifood_v1';

export default function AvisoIfood() {
  const [mostrar, setMostrar] = useState(false);

  useEffect(() => {
    try { if (!sessionStorage.getItem(CHAVE)) setMostrar(true); } catch { setMostrar(true); }
  }, []);

  function fechar() {
    try { sessionStorage.setItem(CHAVE, '1'); } catch { /* */ }
    setMostrar(false);
  }

  if (!mostrar) return null;

  return (
    <div style={s.fundo} role="alertdialog" aria-modal="true" aria-labelledby="aviso-ifood-titulo" onClick={fechar}>
      <div style={s.caixa} onClick={(e) => e.stopPropagation()}>
        <div style={s.icone}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-3-6.7" /><polyline points="21 3 21 9 15 9" />
          </svg>
        </div>
        <div style={s.selo}>iFood integration</div>
        <h2 id="aviso-ifood-titulo" style={s.titulo}>Update required for iFood</h2>
        <p style={s.texto}>
          To receive and manage your iFood orders directly in the system, an update is required.
          Contact the system owner to enable the iFood integration.
        </p>
        <ul style={s.lista}>
          <li style={s.item}><span style={s.check}>✓</span>iFood orders arrive automatically in the panel</li>
          <li style={s.item}><span style={s.check}>✓</span>Stock updated with every iFood sale</li>
          <li style={s.item}><span style={s.check}>✓</span>Sales reports including iFood</li>
        </ul>
      </div>
    </div>
  );
}

const s = {
  fundo: {
    position: 'fixed', inset: 0, zIndex: 2147483646,
    background: 'rgba(10, 14, 20, 0.80)', backdropFilter: 'blur(5px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
    fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
  },
  caixa: {
    background: '#fff', borderRadius: 16, maxWidth: 440, width: '100%',
    padding: '30px 28px', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,.4)',
  },
  icone: {
    width: 64, height: 64, borderRadius: '50%', background: '#EA1D2C',
    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px',
  },
  selo: {
    display: 'inline-block', fontSize: 11, fontWeight: 800, letterSpacing: '.6px', textTransform: 'uppercase',
    color: '#EA1D2C', background: '#FDECEE', borderRadius: 999, padding: '4px 10px', marginBottom: 10,
  },
  titulo: { margin: '0 0 10px', fontSize: 22, color: '#1f2937' },
  texto: { margin: '0 0 16px', fontSize: 15, lineHeight: 1.5, color: '#4b5563' },
  lista: { listStyle: 'none', margin: '0 0 4px', padding: 0, textAlign: 'left', display: 'inline-flex', flexDirection: 'column', gap: 8 },
  item: { fontSize: 14, color: '#374151', display: 'flex', gap: 8, alignItems: 'flex-start' },
  check: { color: '#2f9e52', fontWeight: 800 },
  botoes: { display: 'flex', gap: 10, justifyContent: 'center' },
  secundario: {
    textDecoration: 'none', border: '1.5px solid #e5e7eb', color: '#374151', fontSize: 15, fontWeight: 700,
    padding: '11px 22px', borderRadius: 10,
  },
  botao: {
    appearance: 'none', border: 'none', cursor: 'pointer',
    background: '#EA1D2C', color: '#fff', fontSize: 16, fontWeight: 700,
    padding: '12px 40px', borderRadius: 10,
  },
};
