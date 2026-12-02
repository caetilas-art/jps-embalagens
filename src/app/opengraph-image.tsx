import { ImageResponse } from 'next/og';

export const alt = 'JPS Embalagens – Pallets, porta-pallets e estrados novos e usados';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#0F172A',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, color: '#EA580C', fontWeight: 700 }}>JPS Embalagens</div>
        <div style={{ display: 'flex', fontSize: 68, fontWeight: 800, lineHeight: 1.1, marginTop: 24, maxWidth: 950 }}>
          Pallets e porta-pallets novos e usados, com pronta entrega.
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#CBD5E1', marginTop: 32 }}>
          Freguesia do Ó · São Paulo – SP · Orçamento pelo WhatsApp
        </div>
      </div>
    ),
    size,
  );
}
