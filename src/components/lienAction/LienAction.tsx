import type { ReactNode } from 'react';
import { Link } from 'react-router';

// Lien unique pour tout le site : route interne (React Router) ou adresse externe.
// Les sites externes s'ouvrent dans un nouvel onglet ; tel: et mailto: restent dans la page.

interface LienActionProps {
  vers: string;
  className?: string | undefined;
  ariaLabel?: string | undefined;
  onClick?: (() => void) | undefined;
  children: ReactNode;
}

function estExterne(vers: string): boolean {
  return /^https?:\/\//.test(vers);
}

function estInterne(vers: string): boolean {
  return vers.startsWith('/');
}

export default function LienAction({
  vers,
  className,
  ariaLabel,
  onClick,
  children,
}: LienActionProps) {
  if (estInterne(vers)) {
    return (
      <Link to={vers} className={className} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (estExterne(vers)) {
    return (
      <a
        href={vers}
        className={className}
        aria-label={ariaLabel}
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <span className="visuellement-masque"> (nouvel onglet)</span>
      </a>
    );
  }

  return (
    <a href={vers} className={className} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </a>
  );
}
