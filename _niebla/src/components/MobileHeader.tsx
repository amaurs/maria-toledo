type Props = {
  sectionLabel: string;
  onOpenNav: () => void;
};

export function MobileHeader({ sectionLabel, onOpenNav }: Props) {
  return (
    <header className="mobile-header">
      <button type="button" className="mobile-menu-btn" onClick={onOpenNav} aria-label="Open sections">
        <span className="hamburger" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <div className="mobile-header-title">
        <span className="mobile-header-eyebrow">Section</span>
        <span className="mobile-header-label">{sectionLabel}</span>
      </div>
    </header>
  );
}
