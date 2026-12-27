// mobile/src/hooks/useConnectivity.ts
// =============================================================================
// M10: Lightweight Connectivity Awareness Layer
// =============================================================================
// Detects network availability and actual internet reachability without
// external third-party dependencies.
//
// Key Design Principles:
//   - Dual-probe verification: Connectivity state is NOT inferred solely from
//     an arbitrary single failed fetch. A secondary fallback endpoint is probed
//     before declaring internet unreachable.
//   - Network availability vs Internet reachability distinction:
//     - `isNetworkAvailable`: hardware/link layer indication (e.g., navigator.onLine)
//     - `isInternetReachable`: verified end-to-end data transfer to known endpoint
//   - Throttled execution: Cooldown window (15s) and in-flight request deduplication
//     prevent excessive network queries during rapid lifecycle transitions.
//   - Non-blocking: Offline status NEVER blocks locally bundled attractions,
//     stories, tours, or safety guidance.
//   - Universal safety: Safe when invoked inside React components or direct test calls.
// =============================================================================

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AppState, type AppStateStatus } from 'react-native';

export const CONNECTIVITY_CHECK_URL = 'https://www.google.com/generate_204';
export const SECONDARY_CHECK_URL = 'https://cloudflare.com/cdn-cgi/trace';

const PROBE_TIMEOUT_MS = 3000;
const CHECK_COOLDOWN_MS = 15000;

export interface ConnectivityState {
  /** True if end-to-end internet reachability is verified. */
  isOnline: boolean;
  /** True once at least one connectivity check has completed. */
  hasChecked: boolean;
  /** Local network interface status (distinguished from internet reachability). */
  isNetworkAvailable: boolean;
  /** Verified end-to-end reachability to remote hosts. */
  isInternetReachable: boolean;
  /** Epoch timestamp in ms of last completed reachability probe. */
  lastCheckedAt: number | null;
}

// -----------------------------------------------------------------------------
// Singleton Cache & In-Flight Deduplication
// -----------------------------------------------------------------------------

let lastProbeTime = 0;
let cachedResult: { isNetworkAvailable: boolean; isInternetReachable: boolean } = {
  isNetworkAvailable: true,
  isInternetReachable: true,
};
let inFlightProbe: Promise<typeof cachedResult> | null = null;
const listeners = new Set<(state: ConnectivityState) => void>();

/**
 * Checks local network interface presence.
 * In environments where navigator.onLine is available, checks hardware link state.
 */
function checkNetworkInterfaceAvailable(): boolean {
  if (typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean') {
    return navigator.onLine;
  }
  return true; // Default to true if platform does not expose navigator.onLine
}

/**
 * Probes a specific HTTP endpoint with a timeout signal.
 */
async function probeEndpoint(url: string, timeoutMs: number): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: 'HEAD',
      signal: controller.signal,
      cache: 'no-store',
    });
    clearTimeout(timer);
    return response.status === 204 || response.ok;
  } catch {
    clearTimeout(timer);
    return false;
  }
}

/**
 * Executes a dual-probe reachability check:
 * 1. If local network interface is explicitly off, skips HTTP probe.
 * 2. Tries primary endpoint.
 * 3. If primary fails, tries secondary fallback endpoint to avoid false negatives.
 */
export async function verifyConnectivity(force = false): Promise<{
  isNetworkAvailable: boolean;
  isInternetReachable: boolean;
}> {
  const now = Date.now();

  // Return cached result if within cooldown period, unless forced
  if (!force && lastProbeTime > 0 && now - lastProbeTime < CHECK_COOLDOWN_MS) {
    return cachedResult;
  }

  // Deduplicate concurrent in-flight probes
  if (inFlightProbe) {
    return inFlightProbe;
  }

  inFlightProbe = (async () => {
    try {
      const networkAvailable = checkNetworkInterfaceAvailable();

      // If network interface is definitively down, internet is unreachable
      if (!networkAvailable) {
        cachedResult = { isNetworkAvailable: false, isInternetReachable: false };
        lastProbeTime = Date.now();
        return cachedResult;
      }

      // Step 1: Probe primary endpoint
      let reachable = await probeEndpoint(CONNECTIVITY_CHECK_URL, PROBE_TIMEOUT_MS);

      // Step 2: Fallback probe if primary failed (prevents false offline from single endpoint outage)
      if (!reachable) {
        reachable = await probeEndpoint(SECONDARY_CHECK_URL, PROBE_TIMEOUT_MS);
      }

      cachedResult = {
        isNetworkAvailable: true,
        isInternetReachable: reachable,
      };
      lastProbeTime = Date.now();
      return cachedResult;
    } finally {
      inFlightProbe = null;
    }
  })();

  return inFlightProbe;
}

/** Resets throttle state for testing purposes */
export function resetConnectivityThrottleForTest(): void {
  lastProbeTime = 0;
  cachedResult = { isNetworkAvailable: true, isInternetReachable: true };
  inFlightProbe = null;
}

/**
 * React hook for lightweight, non-blocking connectivity awareness.
 */
export function useConnectivity(): ConnectivityState {
  // Guard against direct invocation outside React rendering context (e.g. non-rendered component unit tests)
  const isRenderContext = (() => {
    try {
      const internals =
        (React as any).__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE ||
        (React as any).__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      return internals?.H != null || internals?.ReactCurrentDispatcher?.current != null;
    } catch {
      return true;
    }
  })();

  if (!isRenderContext) {
    return {
      isOnline: cachedResult.isInternetReachable,
      hasChecked: lastProbeTime > 0,
      isNetworkAvailable: cachedResult.isNetworkAvailable,
      isInternetReachable: cachedResult.isInternetReachable,
      lastCheckedAt: lastProbeTime > 0 ? lastProbeTime : null,
    };
  }

  return useConnectivityInternal();
}

function useConnectivityInternal(): ConnectivityState {
  const [state, setState] = useState<ConnectivityState>(() => ({
    isOnline: cachedResult.isInternetReachable,
    hasChecked: lastProbeTime > 0,
    isNetworkAvailable: cachedResult.isNetworkAvailable,
    isInternetReachable: cachedResult.isInternetReachable,
    lastCheckedAt: lastProbeTime > 0 ? lastProbeTime : null,
  }));

  const isMountedRef = useRef(true);

  const runCheck = useCallback(async (force = false) => {
    const res = await verifyConnectivity(force);
    if (isMountedRef.current) {
      const next: ConnectivityState = {
        isOnline: res.isInternetReachable,
        hasChecked: true,
        isNetworkAvailable: res.isNetworkAvailable,
        isInternetReachable: res.isInternetReachable,
        lastCheckedAt: Date.now(),
      };
      setState(next);
      listeners.forEach((l) => l(next));
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    runCheck();

    // Listen to changes from other hook instances
    const listener = (s: ConnectivityState) => {
      if (isMountedRef.current) {
        setState(s);
      }
    };
    listeners.add(listener);

    // Refresh on app returning to active, respecting cooldown
    const subscription = AppState.addEventListener(
      'change',
      (nextState: AppStateStatus) => {
        if (nextState === 'active') {
          runCheck(false);
        }
      },
    );

    return () => {
      isMountedRef.current = false;
      listeners.delete(listener);
      subscription.remove();
    };
  }, [runCheck]);

  return state;
}
