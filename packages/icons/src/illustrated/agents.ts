import { inTone } from "./drawing";
import type { Shape } from "./drawing";
import { box, dot, form, group, icon, line, path, pearl, rect, tube, burst, oval } from "./parts";
import type { Inks, Paint } from "./ink";

/** A robot's head, about its middle: the head with its ears and aerial, and then its two eyes. */
export function bot(p: Inks, colour: Paint, x = 32, y = 34, scale = 1, aerial = true): Shape[] {
  const at = `translate(${x} ${y}) scale(${scale})`;
  return [
    group(at, ...(aerial ? [line("M0 -18V-23", p.slate.shade, 4), pearl(0, -25, 4, p.gold)] : []), box(p.slate, -28, -5, 8, 14, 3), box(p.slate, 20, -5, 8, 14, 3), box(colour, -23, -18, 46, 38, 12), rect(-16, -9, 32, 20, 8, p.slate.line)),
    group(at, dot(-7.5, 1, 3.6, p.paper.shine), dot(7.5, 1, 3.6, p.paper.shine)),
  ];
}

/** Agents, and what they are given to do. */
export const agents = {
  assistant: icon("AI assistant", "nod", (p) => [...bot(p, p.blue, 32, 40, 0.98, false), burst(32, 12, 10.5, p.gold)]),
  mcpserver: icon("MCP server", "nod", (p) => [
    ...([[16, p.red], [32, p.gold], [48, p.green]] as const).map(([x, c]) => group("translate(0)", tube(c, `M${x} 42V59`, 6.5), box(p.slate, x - 5, 28, 10, 14, 2.5))),
    group("translate(0)", box(p.blue, 5, 6, 54, 27, 7), dot(16, 19, 3.2, p.green.light), dot(26, 19, 3.2, p.gold.light), line("M37 19H48", p.blue.line, 3.8)),
  ]),
  agentskill: icon("Agent skill", "stamp", (p) => [
    group("translate(0)", box(p.violet, 9, 5, 40, 52, 7), line("M18 18H40M18 28H40M18 38H29", p.violet.line, 4)),
    group("translate(0)", dot(46, 46, 14, p.gold.line), dot(46, 46, 11.8, p.gold.base), path("M48.5 37L40 47.5H45.5L43.5 55L52 44.5H46.5Z", p.gold.line, p.gold.line, 1.4)),
  ]),
  toolcall: icon("Tool call", "sway", (p) => [
    form(p.gold, "M24 5.4V13Q24 20 32 20Q40 20 40 13V5.4Q47 9 47 16.5Q47 26 37.5 29.4V47H26.5V29.4Q17 26 17 16.5Q17 9 24 5.4Z", "M21 13.5Q20.6 20 26 23.5"),
    group("translate(0)", tube(p.slate, "M23 52V44Q23 38 29 38", 7.5), tube(p.slate, "M41 52V44Q41 38 35 38", 7.5)),
    box(p.blue, 18, 48, 28, 12, 4),
  ]),
  handoff: icon("Handoff", "nod", (p) => [
    inTone({ tint: 1 }, tube(p.gold, "M12 45H28", 10)),
    inTone({ tint: 1 }, tube(p.gold, "M52 45H36", 10)),
    inTone({ tint: 0, gap: true }, form(p.violet, "M15 16Q15 11 20 11H28Q30.5 11 32 13.5L34 16.5H44Q49 16.5 49 21.5V37Q49 42 44 42H20Q15 42 15 37Z", "M20 23V18Q20 16 22 16")),
    inTone({ tint: 1, gap: true }, group("translate(0)", tube(p.gold, "M12 34H21", 8), box(p.blue, 3, 27, 10, 25, 3.5))),
    inTone({ tint: 1, gap: true }, group("translate(0)", tube(p.gold, "M52 34H43", 8), box(p.green, 51, 27, 10, 25, 3.5))),
  ]),
  orchestrator: icon("Orchestrator", "sway", (p) => [
    group("translate(0)", form(p.paper, "M14 7.5Q15 5.4 17.2 6.4L45.5 21.6L42 28.4L14.8 10.6Q13.2 9.4 14 7.5Z"), tube(p.slate, "M44.5 25.2L55 31", 9)),
    pearl(12, 50, 7.8, p.blue),
    pearl(32, 50, 7.8, p.violet),
    pearl(52, 50, 7.8, p.green),
  ]),
  subagent: icon("Subagent", "nod", (p) => [...bot(p, p.green, 32, 52, 0.42, false), ...bot(p, p.blue, 32, 24.5, 0.74)]),
  scheduledagent: icon("Scheduled agent", "nod", (p) => [
    ...bot(p, p.violet, 27, 29, 0.84),
    group("translate(0)", pearl(47, 47, 14, p.gold), dot(47, 47, 9.8, p.paper.shine), line("M47 47H52", p.slate.line, 3), line("M47 47V40", p.slate.line, 3)),
  ]),
  permissionrequest: icon("Permission request", "stamp", (p) => [
    group("translate(0)", tube(p.gold, "M51 20V37M51 29H57M51 36H56", 6.5), oval(51, 12, 6.2, 6.2, "none", p.gold.line, 6.5), oval(51, 12, 6.2, 6.2, "none", p.gold.base, 2.6)),
    ...bot(p, p.blue, 23, 42, 0.76, false),
    group("translate(0)", pearl(47, 49, 11.5, p.green), line("M41.5 49.5L45.5 53.5L52.5 45", p.paper.shine, 4.2)),
  ]),
  automode: icon("Auto mode", "sway", (p) => [
    group("translate(0)", tube(p.slate, "M9 30H55", 10), tube(p.slate, "M32 34V54", 10)),
    group("translate(0)", oval(32, 32, 23.5, 23.5, "none", p.slate.line, 9), oval(32, 32, 23.5, 23.5, "none", p.slate.base, 5)),
    group("translate(0)", dot(32, 32, 12, p.blue.line), dot(32, 32, 9.8, p.blue.base), burst(32, 32, 8, p.gold)),
  ]),
  browseragent: icon("Browser agent", "nod", (p) => [
    group("translate(0)", box(p.paper, 4, 7, 56, 50, 7), rect(5.4, 8.4, 53.2, 10, 5, p.violet.base), dot(13, 13.4, 2.1, p.paper.shine), dot(20, 13.4, 2.1, p.paper.shine)),
    rect(12, 24, 40, 25, 10, p.slate.line),
    group("translate(0)", dot(24, 36.5, 5, p.sky.light), dot(40, 36.5, 5, p.sky.light)),
  ]),
  agentteam: icon("Agent team", "nod", (p) => [...bot(p, p.violet, 13, 22, 0.4), ...bot(p, p.green, 51, 22, 0.4), ...bot(p, p.blue, 32, 42, 0.6, false)]),
  computeruse: icon("Computer use", "nod", (p) => [
    group("translate(0)", line("M32 47V56M21 57.5H43", p.slate.shade, 5.5), box(p.slate, 4, 5, 56, 42, 6)),
    rect(9, 10, 46, 32, 3, p.sky.base, p.slate.line, 1.8),
    group("translate(0)", box(p.green, 12, 14, 18, 12, 4)),
    group("translate(35 22)", path("M0 0V17L4.4 13.2L7.6 20L11.4 18.2L8.3 11.6L14 11.2Z", p.paper.shine, p.slate.line, 2.6)),
  ]),
};
