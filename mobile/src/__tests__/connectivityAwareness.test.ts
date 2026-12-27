// mobile/src/__tests__/connectivityAwareness.test.ts
// =============================================================================
// M10: Connectivity Awareness & Dual-Probe Verification Tests
// =============================================================================
// Verifies:
//   1. Dual-probe verification (primary + secondary fallback).
//   2. Not inferring offline status from a single arbitrary failed fetch.
//   3. Hardware network availability vs end-to-end internet reachability.
//   4. Request deduplication & 15-second cooldown throttling.
//   5. OfflineBanner non-blocking rendering behavior.
// =============================================================================

import {
  verifyConnectivity,
  resetConnectivityThrottleForTest,
  CONNECTIVITY_CHECK_URL,
  SECONDARY_CHECK_URL,
} from '../hooks/useConnectivity';
import { OfflineBanner } from '../components/OfflineBanner';

describe('M10: Connectivity Awareness Layer', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    resetConnectivityThrottleForTest();
    jest.clearAllMocks();
  });

  afterAll(() => {
    globalThis.fetch = originalFetch;
  });

  it('reports online when primary 204 endpoint succeeds', async () => {
    globalThis.fetch = jest.fn().mockImplementation((url) => {
      if (url === CONNECTIVITY_CHECK_URL) {
        return Promise.resolve({ status: 204, ok: true });
      }
      return Promise.reject(new Error('Unknown URL'));
    });

    const result = await verifyConnectivity(true);
    expect(result.isInternetReachable).toBe(true);
    expect(result.isNetworkAvailable).toBe(true);
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });

  it('falls back to secondary endpoint when primary fails — avoids false offline', async () => {
    globalThis.fetch = jest.fn().mockImplementation((url) => {
      if (url === CONNECTIVITY_CHECK_URL) {
        return Promise.reject(new Error('DNS resolution error or timeout'));
      }
      if (url === SECONDARY_CHECK_URL) {
        return Promise.resolve({ status: 200, ok: true });
      }
      return Promise.reject(new Error('Unknown URL'));
    });

    const result = await verifyConnectivity(true);
    expect(result.isInternetReachable).toBe(true);
    expect(result.isNetworkAvailable).toBe(true);
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });

  it('declares offline only when BOTH primary and secondary probes fail', async () => {
    globalThis.fetch = jest.fn().mockRejectedValue(new Error('Network request failed'));

    const result = await verifyConnectivity(true);
    expect(result.isInternetReachable).toBe(false);
    expect(result.isNetworkAvailable).toBe(true); // Interface up, but internet unreachable
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });

  it('respects 15-second throttling cooldown and deduplicates probes', async () => {
    let callCount = 0;
    globalThis.fetch = jest.fn().mockImplementation(() => {
      callCount++;
      return Promise.resolve({ status: 204, ok: true });
    });

    // First call probes
    const res1 = await verifyConnectivity(false);
    expect(callCount).toBe(1);
    expect(res1.isInternetReachable).toBe(true);

    // Immediate second call should use cache, NOT fire new fetch
    const res2 = await verifyConnectivity(false);
    expect(callCount).toBe(1);
    expect(res2.isInternetReachable).toBe(true);

    // Third call with force=true bypasses cooldown
    const res3 = await verifyConnectivity(true);
    expect(callCount).toBe(2);
    expect(res3.isInternetReachable).toBe(true);
  });

  it('OfflineBanner returns null when online', () => {
    const element = OfflineBanner({ isOnline: true, hasChecked: true });
    expect(element).toBeNull();
  });

  it('OfflineBanner returns null before check completes to prevent false flash', () => {
    const element = OfflineBanner({ isOnline: false, hasChecked: false });
    expect(element).toBeNull();
  });

  it('OfflineBanner renders subtle non-blocking pill when offline and checked', () => {
    const element = OfflineBanner({ isOnline: false, hasChecked: true });
    expect(element).not.toBeNull();
    expect(element?.props?.testID).toBe('offline-banner');
  });
});
