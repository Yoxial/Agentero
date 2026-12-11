import { describe, expect, it } from "vitest";

import { agentRailSurfaces } from "@/lib/workspace/agent-rail-surfaces";

const enabled = { plazaEnabled: true, plazaHiddenSources: [] };

describe("agentRailSurfaces", () => {
	it("pins the Daily Papers panel in the conversation rail", () => {
		const surfaces = agentRailSurfaces(enabled);

		expect(surfaces.map((surface) => surface.id)).toEqual(["huggingface"]);
		expect(surfaces[0]?.icon).toBe("huggingFace");
		expect(surfaces[0]?.path).toBe("agentero:plaza/huggingface");
	});

	it("respects individually hidden sources", () => {
		expect(
			agentRailSurfaces({ ...enabled, plazaHiddenSources: ["huggingface"] }),
		).toEqual([]);
	});

	it("drops Plaza shortcuts while Plaza is disabled in Settings", () => {
		expect(agentRailSurfaces({ ...enabled, plazaEnabled: false })).toEqual([]);
	});
});
