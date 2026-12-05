import React, { useEffect } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation } from 'lucide-react';
import { buildGoogleMapsDirectionsUrl } from '../lib/whatsapp';

interface ShopMapProps {
  businessName: string;
  address: string;
  locationSummary: string;
  lat: number;
  lng: number;
  hasExactAddress: boolean;
}

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

function InnerMap({
  businessName,
  address,
  locationSummary,
  lat,
  lng,
  hasExactAddress,
}: ShopMapProps) {
  const status = useApiLoadingStatus();

  useEffect(() => {
    if (status === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [status]);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <MapFallbackCard
        businessName={businessName}
        address={address}
        locationSummary={locationSummary}
        lat={lat}
        lng={lng}
        hasExactAddress={hasExactAddress}
      />
    );
  }

  return (
    <div className="w-full h-[360px] border border-[#EAEAEA] bg-[#F7F7F7] relative">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        center={{ lat, lng }}
        zoom={hasExactAddress ? 16 : 13}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker position={{ lat, lng }} title={businessName}>
          <Pin background="#111111" borderColor="#C9A45C" glyphColor="#C9A45C" />
        </AdvancedMarker>
      </GoogleMap>
    </div>
  );
}

function MapFallbackCard({
  businessName,
  address,
  locationSummary,
  lat,
  lng,
  hasExactAddress,
}: ShopMapProps) {
  const directionsUrl = buildGoogleMapsDirectionsUrl(lat, lng, address, hasExactAddress);

  return (
    <div className="w-full h-[360px] border border-[#EAEAEA] bg-[#F7F7F7] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-12 h-12 bg-white border border-[#EAEAEA] flex items-center justify-center mb-4">
        <MapPin className="w-6 h-6 text-[#C9A45C]" aria-hidden="true" />
      </div>
      <h3 className="text-base font-bold text-[#111111] mb-1">{businessName}</h3>
      <p className="text-sm text-[#555555] max-w-md mb-2">
        {hasExactAddress ? address : `${locationSummary} — exact street pin awaiting configuration in Owner Settings.`}
      </p>
      <p className="text-xs text-[#777777] tabular-nums mb-5">
        Tamale Region ({lat.toFixed(4)}, {lng.toFixed(4)})
      </p>
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-motion inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white text-sm font-medium hover:bg-[#333333]"
      >
        <Navigation className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
        <span>Get Directions on Google Maps</span>
      </a>
    </div>
  );
}

export function ShopMap(props: ShopMapProps) {
  const directionsUrl = buildGoogleMapsDirectionsUrl(
    props.lat,
    props.lng,
    props.address,
    props.hasExactAddress
  );

  return (
    <div className="space-y-4">
      {MAPS_API_KEY ? (
        <APIProvider apiKey={MAPS_API_KEY} language="en" region="GH">
          <InnerMap {...props} />
        </APIProvider>
      ) : (
        <MapFallbackCard {...props} />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-[#F7F7F7] border border-[#EAEAEA]">
        <div className="text-sm">
          <p className="font-semibold text-[#111111]">
            {props.hasExactAddress ? props.address : props.locationSummary}
          </p>
          {!props.hasExactAddress && (
            <p className="text-xs text-[#555555] mt-0.5">
              Centered on Tamale. Exact street address and pin coordinates can be set in Owner Settings.
            </p>
          )}
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-motion inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#111111] text-white text-sm font-medium hover:bg-[#333333] whitespace-nowrap shrink-0"
        >
          <Navigation className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
          <span>Get Directions</span>
        </a>
      </div>
    </div>
  );
}
