import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Crosshair, ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { Language } from '../types';
import { ASSET_LOGO, OFFICE_PROFILE } from '../data/sgecData';
import { UI, t } from '../i18n';
import { withBase } from '../utils/paths';
import { MOZAMBIQUE_PATH, projectMz } from './MozambiqueProjectMap';

interface OfficeLocationMapProps {
  lang: Language;
}

interface ResolvedOfficeLocation {
  position: { lat: number; lng: number };
  formattedAddress: string;
  googleMapsUri: string;
  source: 'places' | 'fallback';
}

const DEFAULT_FALLBACK_LOCATION: ResolvedOfficeLocation = {
  position: { lat: OFFICE_PROFILE.lat, lng: OFFICE_PROFILE.lon },
  formattedAddress: `${OFFICE_PROFILE.streetAddress}, Maputo, Mozambique`,
  googleMapsUri: OFFICE_PROFILE.mapsQueryUrl,
  source: 'fallback',
};

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ?? '';

function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? err.message
      : typeof err === 'object' && err !== null
        ? JSON.stringify(err)
        : String(err);
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceeded') ||
    msg.includes('429')
  );
}

interface OfficePinControllerProps {
  lang: Language;
  onResolved: (loc: ResolvedOfficeLocation) => void;
  resolved: ResolvedOfficeLocation;
  resetSignal: number;
}

function OfficePinController({
  lang,
  onResolved,
  resolved,
  resetSignal,
}: OfficePinControllerProps) {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const onResolvedRef = useRef(onResolved);
  onResolvedRef.current = onResolved;

  const lastQueryKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);

  const queryText = `${OFFICE_PROFILE.streetAddress}, Maputo, Mozambique`;
  const requestKey = `${queryText}|mz|${lang === 'pt' ? 'pt' : 'en'}`;

  useEffect(() => {
    if (!placesLibrary || !map) return;
    if (lastQueryKeyRef.current === requestKey) return;
    if (inFlightRef.current?.key === requestKey) return;

    let cancelled = false;

    const promise = placesLibrary.Place.searchByText({
      textQuery: queryText,
      fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
      maxResultCount: 1,
      language: lang === 'pt' ? 'pt-PT' : 'en',
      region: 'mz',
    })
      .then(({ places }) => {
        if (cancelled) return;
        lastQueryKeyRef.current = requestKey;
        const first = places?.[0];
        if (first?.location) {
          const pos = {
            lat: first.location.lat(),
            lng: first.location.lng(),
          };
          onResolvedRef.current({
            position: pos,
            formattedAddress:
              first.formattedAddress || `${OFFICE_PROFILE.streetAddress}, Maputo, Mozambique`,
            googleMapsUri: first.googleMapsURI || OFFICE_PROFILE.mapsQueryUrl,
            source: 'places',
          });
          map.panTo(pos);
          map.setZoom(16);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastQueryKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      })
      .finally(() => {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
      });

    inFlightRef.current = { key: requestKey, promise };

    return () => {
      cancelled = true;
    };
  }, [placesLibrary, map, queryText, requestKey, lang]);

  useEffect(() => {
    if (!map || resetSignal === 0) return;
    map.panTo(resolved.position);
    map.setZoom(16);
    setInfoOpen(true);
  }, [map, resetSignal, resolved.position]);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={resolved.position}
        title="SGEC, Lda — Head Office"
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <div className="relative flex flex-col items-center cursor-pointer group">
          <div className="w-12 h-12 rounded-full bg-white border-2 border-[#0071E3] shadow-[0_6px_18px_rgba(15,23,42,0.32)] flex items-center justify-center p-1 transition-transform duration-150 group-hover:scale-105">
            <img
              src={withBase(ASSET_LOGO)}
              alt="SGEC, Lda"
              className="w-full h-full object-contain rounded-full"
              draggable={false}
            />
          </div>
          <span
            aria-hidden="true"
            className="w-0 h-0 -mt-[1px] border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-[#0071E3]"
          />
        </div>
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-0.5 text-[#111318] leading-snug flex items-start gap-2.5">
            <img
              src={withBase(ASSET_LOGO)}
              alt=""
              className="w-9 h-9 object-contain shrink-0 rounded-full border border-slate-200 bg-white p-0.5"
              draggable={false}
            />
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-[#111318]">SGEC, Lda</p>
              <p className="mt-0.5 text-[12px] text-[#374151]">
                {OFFICE_PROFILE.streetAddress}
              </p>
              <p className="text-[11px] text-[#4B5563]">{t(OFFICE_PROFILE.city, lang)}</p>
              <a
                href={resolved.googleMapsUri}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0071E3] hover:underline"
              >
                <span>{t(UI.office.openMaps, lang)}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function StaticFallbackPin({ lang }: { lang: Language }) {
  const [hqX, hqY] = projectMz(OFFICE_PROFILE.lat, OFFICE_PROFILE.lon);
  return (
    <div className="relative h-full w-full bg-[#0B0D12] flex flex-col items-center justify-center p-4 overflow-hidden">
      <svg
        viewBox="0 0 340 500"
        role="img"
        aria-label={t(OFFICE_PROFILE.city, lang)}
        className="h-full max-h-[190px] w-auto"
      >
        <defs>
          <clipPath id="sgec-fallback-logo-clip">
            <circle cx={hqX} cy={hqY} r={34} />
          </clipPath>
        </defs>
        <path
          d={MOZAMBIQUE_PATH}
          fill="#1B2333"
          stroke="#38BDF8"
          strokeOpacity="0.55"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx={hqX} cy={hqY} r={52} fill="rgba(56,189,248,0.22)" />
        <circle cx={hqX} cy={hqY} r={37} fill="#FFFFFF" stroke="#0071E3" strokeWidth="6" />
        <image
          href={withBase(ASSET_LOGO)}
          x={hqX - 34}
          y={hqY - 34}
          width={68}
          height={68}
          clipPath="url(#sgec-fallback-logo-clip)"
          preserveAspectRatio="xMidYMid meet"
        />
      </svg>
      <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
        <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
        <span>{t(OFFICE_PROFILE.city, lang)}</span>
      </span>
    </div>
  );
}

export function OfficeLocationMap({ lang }: OfficeLocationMapProps) {
  const [resolved, setResolved] = useState<ResolvedOfficeLocation>(DEFAULT_FALLBACK_LOCATION);
  const [resetSignal, setResetSignal] = useState(0);
  const [quotaReached, setQuotaReached] = useState(false);

  useEffect(() => {
    const onQuota = () => setQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const handleResolved = useCallback((loc: ResolvedOfficeLocation) => {
    setResolved(loc);
  }, []);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${resolved.position.lat},${resolved.position.lng}`
  )}`;

  const showLiveMap = Boolean(MAPS_API_KEY) && !quotaReached;

  return (
    <div className="overflow-hidden border-b border-slate-200">
      <div className="relative h-[260px] sm:h-[290px] w-full bg-[#EEF1F6]">
        {showLiveMap ? (
          <APIProvider
            apiKey={MAPS_API_KEY}
            libraries={['marker', 'places']}
            language={lang === 'pt' ? 'pt-PT' : 'en'}
            region="MZ"
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={DEFAULT_FALLBACK_LOCATION.position}
              defaultZoom={16}
              gestureHandling="cooperative"
              mapTypeControl={false}
              streetViewControl={true}
              fullscreenControl={true}
              zoomControl={true}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="w-full h-full"
            >
              <OfficePinController
                lang={lang}
                resolved={resolved}
                onResolved={handleResolved}
                resetSignal={resetSignal}
              />
            </GoogleMap>
          </APIProvider>
        ) : (
          <StaticFallbackPin lang={lang} />
        )}

        {showLiveMap && (
          <button
            type="button"
            onClick={() => setResetSignal((n) => n + 1)}
            aria-label={t(UI.office.recenterMap, lang)}
            title={t(UI.office.recenterMap, lang)}
            className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#111318] bg-white/95 hover:bg-white border border-slate-300/80 rounded-full shadow-sm transition-colors"
          >
            <Crosshair className="w-3.5 h-3.5 text-[#0071E3]" aria-hidden="true" />
            <span>{t(UI.office.recenterMap, lang)}</span>
          </button>
        )}
      </div>

      <div className="px-4 py-2.5 bg-[#F8FAFC] border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <a
          href={resolved.googleMapsUri}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-[#0071E3] hover:underline underline-offset-4"
        >
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t(UI.office.openMaps, lang)}</span>
        </a>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-[#111318] hover:text-[#0071E3] transition-colors"
        >
          <Navigation className="w-3.5 h-3.5 text-[#0071E3]" aria-hidden="true" />
          <span>{t(UI.office.directions, lang)}</span>
        </a>
      </div>
    </div>
  );
}
