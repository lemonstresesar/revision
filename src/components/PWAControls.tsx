import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'solid' | 'subtle';
  showFallbackInfo?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'subtle',
  showFallbackInfo = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (!showFallbackInfo) return null;
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
        Application installée sur cet appareil
      </span>
    );
  }

  const baseClass =
    variant === 'solid'
      ? 'min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer'
      : 'min-h-[40px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={baseClass}>
        <Download className="h-4 w-4 shrink-0" />
        Installer l’app
      </button>
    );
  }

  if (isIOS || showFallbackInfo) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowGuide(true)}
          className={baseClass}
        >
          <Smartphone className="h-4 w-4 shrink-0" />
          Installer (PWA)
        </button>

        {showGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 backdrop-blur-[2px] p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-guide-title"
          >
            <div className="animate-pop w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h3 id="pwa-guide-title" className="text-lg font-bold text-slate-900">
                  Installer revision hors ligne
                </h3>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Fermer le guide d’installation"
                  className="rounded-lg p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
                {isIOS ? (
                  <>
                    <p>1. Appuyez sur l’icône <strong>Partager</strong> dans Safari.</p>
                    <p>2. Sélectionnez <strong>Sur l’écran d’accueil</strong>.</p>
                    <p>3. Confirmez avec <strong>Ajouter</strong> : tous vos cours restent accessibles sans connexion.</p>
                  </>
                ) : (
                  <>
                    <p><strong>Sur Chrome / Edge / Android :</strong> ouvrez le menu du navigateur puis choisissez <strong>Installer revision</strong> ou <strong>Ajouter à l’écran d’accueil</strong>.</p>
                    <p><strong>Sur iPhone / iPad (Safari) :</strong> appuyez sur <strong>Partager</strong> puis <strong>Sur l’écran d’accueil</strong>.</p>
                    <p className="text-xs text-slate-500">
                      Une fois installée, l’application charge les exercices, cours, corrigés, QCM, flashcards et laboratoires 100 % hors ligne.
                    </p>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="mt-6 w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Compris
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-5 left-4 z-50 inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900 shadow-sm"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      Mode hors ligne — contenu mis en cache disponible
    </div>
  );
};
