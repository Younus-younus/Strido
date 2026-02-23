// Central logo component — swap LOGO_MARK_URL to update branding everywhere
export const LOGO_MARK_URL =
  'https://customer-assets.emergentagent.com/job_calm-strido/artifacts/0ti5ed35_Strido%20logo%20V1%20PDF.png';

export default function Logo({ height = 40, showText = true, className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src={LOGO_MARK_URL}
        alt="Strido"
        style={{ height: `${height}px`, width: 'auto', objectFit: 'contain' }}
      />
      {showText && (
        <span
          className="font-semibold tracking-tight"
          style={{ fontSize: '1.2rem', color: '#2D3142', fontFamily: 'Inter, sans-serif' }}
        >
          strido
        </span>
      )}
    </div>
  );
}
