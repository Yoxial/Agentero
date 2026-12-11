/** Lite shows note/folder creation only in reading areas of the vault. */
import { toVaultRelative } from "@/lib/core/path";
import type { TreeCreateKind } from "@/lib/vault/store";

export type CreateContext =
	| "data"
	| "notes"
	| "thesis"
	| "papers"
	| "agent"
	| "experiments"
	| null;

const CONTEXT_KINDS = {
	// Preserve compatibility with saved paths, without offering authoring actions.
	data: [],
	notes: ["file", "folder"],
	thesis: [],
	papers: ["file", "folder"],
	agent: [],
	experiments: [],
} as const satisfies Record<
	Exclude<CreateContext, null>,
	readonly TreeCreateKind[]
>;

/** Generic surfaces only create notes and folders. */
export const DEFAULT_CREATE_KINDS: readonly TreeCreateKind[] = [
	"file",
	"folder",
];

export function createContextFor(
	vaultPath: string | null,
	path: string | null,
): CreateContext {
	if (!vaultPath || !path) return null;
	const rel = toVaultRelative(vaultPath.toLowerCase(), path.toLowerCase());
	if (rel === "agents.md" || rel === ".agents" || rel.startsWith(".agents/")) {
		return "agent";
	}
	if (rel === "experiments" || rel.startsWith("experiments/")) {
		return "experiments";
	}
	for (const face of ["data", "notes", "thesis", "papers"] as const) {
		if (rel === face || rel.startsWith(`${face}/`)) return face;
	}
	return null;
}

export function createKindsFor(
	context: CreateContext,
): readonly TreeCreateKind[] {
	return context ? CONTEXT_KINDS[context] : DEFAULT_CREATE_KINDS;
}

/** Exclude only reserved top-level tool directories. Attachments and nested
 * user collections with the same names remain available. Nothing is deleted. */
export function isLiteNavigationNode(
	vault: string | null,
	node: { path: string; kind: string },
): boolean {
	if (!vault || node.kind !== "directory") return true;
	const path = toVaultRelative(vault.toLowerCase(), node.path.toLowerCase());
	return path !== "experiments" && path !== "data" && path !== "thesis";
}
