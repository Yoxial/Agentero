/**
 * 广场（Plaza）center panel: one native view or embedded source per tab.
 * Each child row opens its source's tab. The Plaza root only expands or collapses.
 */

import { lazy } from "react";
import { useTranslation } from "react-i18next";
import { EmptyState } from "@/components/ui/empty-state";
import {
	PLAZA_VIRTUAL_PATH,
	plazaSourceForPath,
	plazaSourceLabel,
} from "@/lib/plaza";

const PlazaArxivRecView = lazy(() =>
	import("@/components/plaza/plaza-arxiv-rec-view").then((m) => ({
		default: m.PlazaArxivRecView,
	})),
);
const PlazaFeedsView = lazy(() =>
	import("@/components/plaza/plaza-feeds-view").then((m) => ({
		default: m.PlazaFeedsView,
	})),
);
const PlazaHuggingFaceView = lazy(() =>
	import("@/components/plaza/plaza-huggingface-view").then((m) => ({
		default: m.PlazaHuggingFaceView,
	})),
);
const PlazaWebFrame = lazy(() =>
	import("@/components/plaza/plaza-web-frame").then((m) => ({
		default: m.PlazaWebFrame,
	})),
);

export function PlazaView({
	path,
	className,
}: {
	path: string;
	className?: string;
}) {
	const { t } = useTranslation("sidebar");
	const source = plazaSourceForPath(path);

	if (source?.panel === "feeds") {
		return <PlazaFeedsView className={className} />;
	}

	if (source?.panel === "arxivRec") {
		return <PlazaArxivRecView className={className} />;
	}

	if (source?.panel === "huggingface") {
		return <PlazaHuggingFaceView className={className} />;
	}

	if (source?.url) {
		return (
			<PlazaWebFrame
				homeUrl={source.url}
				desktopWidth={source.desktopWidth}
				embedOrigin={source.embedOrigin?.() ?? null}
				lastPathStorageKey={
					source.embedOrigin
						? `agentero:plaza:${source.id}:last-path`
						: undefined
				}
				title={plazaSourceLabel(source)}
				className={className}
			/>
		);
	}

	if (source) {
		return (
			<EmptyState className={className}>
				{t("plaza.comingSoonFor", { label: plazaSourceLabel(source) })}
			</EmptyState>
		);
	}

	// The Plaza root has no page of its own — it is a tree folder only.
	if (path === PLAZA_VIRTUAL_PATH) return null;
	// Saved layouts can contain a removed source. Never reopen its remote URL.
	return (
		<EmptyState className={className}>{t("plaza.retiredSource")}</EmptyState>
	);
}
