import { galleryIcons } from "../packages/icons/src/gallery";

// Slugs are written without gaps, so the words of the longer ones are listed here. Everything else is a single word.
const words = `
ab-test action-run add-circle add-group add-image add-square add-to-list agent-handbook agent-inbox agent-loop agent-skill agent-team agent-wallet
ai-avatar ai-calendar ai-call ai-chart ai-chat ai-code-review ai-mail ai-meeting ai-music ai-notes ai-search ai-sheet ai-slides ai-watermark
alert-circle align-center align-right api-key app-folder approved-file area-chart arrow-down arrow-down-circle arrow-down-left arrow-down-right
arrow-left-circle arrow-up arrow-up-circle arrow-up-right audio-file background-agent bar-chart bell-off bell-ringing blue-green bookmark-add
bottom-panel broken-image browser-agent bug-bounty calendar-check calendar-event camera-off chain-of-thought check-circle cherry-pick chevron-left
chevron-right chevron-up clipboard-check clone-repo closed-issue closed-pr close-panel cloud-download cloud-off cloud-server cloud-sync cloud-upload
code-block code-comment code-completion code-file code-folding code-generation code-owner collapse-rows command-key command-palette compare-branches
computer-use config-file contact-card context-limit cooling-fan cron-job dashed-circle database-sync data-cleaning data-lake date-range deep-research
delete-branch delete-file delete-folder dependency-graph depth-map double-check double-chevron-down double-chevron-up double-tap download-file draft-pr
drag-sideways edit-file edit-profile edit-with-ai enter-key env-file error-circle face-scan feature-flag file-plus file-warning filter-lines
find-in-file fine-tuning first-page folder-open folder-upload font-size full-screen funnel-chart git-graph git-ignore good-first-issue group-chat
hang-up hard-hat health-check hot-reload human-in-loop image-file image-generation image-to-video improve-prompt inspect-element jump-to kill-switch
knowledge-graph last-page lib-ai lib-all lib-arrow lib-buttons lib-check lib-chevron lib-choices lib-close lib-code lib-components lib-content lib-copy
lib-cube lib-customize lib-display lib-feedback lib-fields lib-filter lib-grid lib-inputs lib-install lib-lock lib-micro lib-minus lib-mute
lib-navigation lib-numbers lib-panel lib-pause lib-play lib-plus lib-preview lib-pro lib-search lib-sidebar lib-sound lib-stop lib-theme lib-up-down
lib-widgets lip-sync load-arcs load-balancer load-bars load-dots load-infinity load-progress load-pulse load-round load-spokes load-squares load-swap
local-model long-press magic-wand mcp-server memory-card merge-queue mic-off mixture-of-experts model-arena model-picker model-routing more-vertical
move-to-folder multi-cursor mute-chat nearby-share neural-network new-folder new-message next-step no-results nut-bolt open-book open-issue open-mail
open-package open-panel package-check paint-brush paint-bucket paint-roller passing-tests pause-circle permission-request pin-off play-circle
play-on-screen pointing-hand pose-estimation power-bank power-socket printer-3d prompt-cache prompt-injection prompt-library protected-branch
pull-request pulse-line qr-scan question-bubble question-mark radar-chart radio-selected rate-limit read-text reasoning-effort red-team release-tag
remove-background remove-circle remove-filter remove-from-list remove-square rename-symbol revert-commit right-panel robot-arm sad-face scan-search
scatter-plot scheduled-agent screen-share scroll-to-top search-code search-folder security-question security-scan select-arrows send-later server-down
server-stack settings-gears shield-alert shield-lock shield-off sign-in sign-out skip-ahead slides-file smart-glasses smart-speaker smart-watch
soldering-iron sort-ascending sort-az sort-descending speaker-low speech-to-text spirit-level split-screen spray-can squash-commits ssh-key
ssl-certificate stack-trace step-into step-out step-over stop-sign street-map style-transfer sub-agent suggested-prompts system-prompt table-rows
tape-measure tap-to-pay test-tube text-color text-cursor text-to-3d text-to-speech time-series tool-call top-bar tree-view trending-down two-factor
unknown-file upload-file usb-stick user-check user-circle user-settings utility-knife vector-database video-call video-file video-generation
voice-clone voice-mode volume-up vr-headset web-search wifi-off word-document zoom-in zoom-out`;

const spelled = new Map<string, string>();
for (const name of words.trim().split(/\s+/)) {
  // The artwork says "colour", the code around it says "color".
  const slug = [name.replaceAll("-", ""), name.replaceAll("-", "").replace("color", "colour")].find((slug) => Object.hasOwn(galleryIcons, slug));
  if (!slug || spelled.has(slug)) throw new Error("No icon, or a second name, for " + name);
  spelled.set(slug, name);
}

/** The name of an icon in the React package, the same in every style: arrowupright is ArrowUpRightIcon. */
export const iconName = (slug: string) =>
  (spelled.get(slug) ?? slug).split("-").map((word) => word.replace(/[a-z]/, (letter) => letter.toUpperCase())).join("") + "Icon";
