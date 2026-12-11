import { describe, expect, it, vi } from "vitest";

import {
	AGENT_SURFACE_COMPONENT,
	type AgentSurfaceDock,
	agentSurfaceTitle,
	isAgentSurfacePath,
	openAgentSurfacePanel,
} from "@/lib/agent/agent-surface";

const PAPERS_PATH = "agentero:plaza/huggingface";
type AddPanelOptions = Parameters<AgentSurfaceDock["addPanel"]>[0];

function fakeDock() {
	const panels = new Map<
		string,
		{ api: { setActive: ReturnType<typeof vi.fn> } }
	>();
	const getPanel = vi.fn((id: string) => panels.get(id));
	const addPanel = vi.fn((options: AddPanelOptions) => {
		const panel = { api: { setActive: vi.fn() } };
		panels.set(options.id, panel);
		return panel;
	});
	const dock: AgentSurfaceDock = { getPanel, addPanel };
	return { dock, panels, addPanel };
}

describe("agent surfaces", () => {
	it("hosts the Daily Papers panel as an Agent-window tab", () => {
		expect(isAgentSurfacePath(PAPERS_PATH)).toBe(true);
		// Title follows the Plaza source label in whichever locale is active.
		expect(agentSurfaceTitle(PAPERS_PATH)).toMatch(/Hugging Face/);
	});

	it("keeps embedded Plaza pages and session slots in their own docks", () => {
		// Embedded sources need a real browser pane, which the Agent dock lacks.
		expect(isAgentSurfacePath("agentero:plaza/feeds")).toBe(false);
		expect(isAgentSurfacePath("agentero:plaza/modelscope")).toBe(false);
		expect(isAgentSurfacePath("agentero:plaza")).toBe(false);
		expect(isAgentSurfacePath("4f1c1a2e-slot-id")).toBe(false);
		expect(isAgentSurfacePath(null)).toBe(false);
		expect(isAgentSurfacePath("agentero:plaza/ccf-deadlines")).toBe(false);
	});

	it("adds the surface beside the active conversation, keyed by its path", () => {
		const { dock, addPanel } = fakeDock();

		expect(openAgentSurfacePanel(dock, PAPERS_PATH)).toBe(true);
		expect(addPanel).toHaveBeenCalledWith({
			id: PAPERS_PATH,
			component: AGENT_SURFACE_COMPONENT,
			title: agentSurfaceTitle(PAPERS_PATH),
			renderer: "onlyWhenVisible",
			params: { path: PAPERS_PATH },
		});
	});

	it("focuses the open tab instead of adding a second copy", () => {
		const { dock, panels, addPanel } = fakeDock();
		openAgentSurfacePanel(dock, PAPERS_PATH);
		const setActive = panels.get(PAPERS_PATH)?.api.setActive;
		setActive?.mockClear();

		expect(openAgentSurfacePanel(dock, PAPERS_PATH)).toBe(false);
		expect(addPanel).toHaveBeenCalledOnce();
		expect(setActive).toHaveBeenCalledOnce();
	});

	it("ignores paths the Agent dock cannot render", () => {
		const { dock, addPanel } = fakeDock();

		expect(openAgentSurfacePanel(dock, "agentero:plaza/feeds")).toBe(false);
		expect(addPanel).not.toHaveBeenCalled();
	});
});
