/**
 * Shared catalog scan.
 *
 * The panel and its soft-probe share one in-flight scan and a short TTL.
 * Installing, removing or re-probing an agent invalidates the cache; the TTL
 * bounds how long a CLI installed in another terminal stays invisible.
 */
import { type CatalogScanResponse, scanCatalog } from "@/lib/agent/api";

/** Reuse window for recent scans before probing PATH again. */
const TTL_MS = 30_000;

let cached: { at: number; value: CatalogScanResponse } | null = null;
let inflight: Promise<CatalogScanResponse> | null = null;
/** Bumped by {@link invalidateCatalogScan}; a request that started before an
 *  invalidation must not write its (already stale) result into the cache. */
let generation = 0;

/**
 * Scan the local catalog, reusing a recent shared result unless `force` is set.
 * `force` is for user-visible waits (CLI login, agent switch) where a cached
 * answer would look stale; Settings and onboarding call `scanCatalog` directly.
 */
export function scanCatalogCached(opts?: {
	force?: boolean;
}): Promise<CatalogScanResponse> {
	if (!opts?.force && cached && Date.now() - cached.at < TTL_MS) {
		return Promise.resolve(cached.value);
	}
	if (inflight) return inflight;
	const startedAt = generation;
	const request = scanCatalog().then((value) => {
		if (generation === startedAt) cached = { at: Date.now(), value };
		return value;
	});
	const tracked = request.finally(() => {
		if (inflight === tracked) inflight = null;
	});
	inflight = tracked;
	return tracked;
}

/** Drop the shared result (registry writes, probes, installers). */
export function invalidateCatalogScan(): void {
	generation += 1;
	cached = null;
	inflight = null;
}
