import { marks } from "./brand-paths";
import { group, icon, path, rect, dot } from "./parts";

/** Black marks sit on a black tile in white, so that they can be seen on any page. */
export const dark = (colour = "#000000") => rect(4, 4, 56, 56, 13, colour);
const white = "#ffffff";
const moby = "#54b4e8";
const fine = (d: string, colour: string) => ({ ...path(d, colour), solid: true });
/** For a mark that is mostly holes: the holes are left to `evenodd`, so a sticker can fill them by going without it. */
const sheeted = (shape: ReturnType<typeof fine>) => ({ ...shape, whole: true, attrs: { ...shape.attrs, fillRule: "evenodd" } });

/** Lines that would run into each other in the outline look are drawn with a finer pen there. 0 leaves a shape out. */
const fineLined = (pen: number, shape: ReturnType<typeof path>) => ({ ...shape, pen });

/** Company marks in their own shapes and colours. They are not repainted by styles or palettes. */
export const brands = {
  githublogo: icon("GitHub", "nod", () => [dark("#181717"), dot(32, 32.42, 20, white), fineLined(0.6, path(marks.github[1], "#181717")), fineLined(0.6, path(marks.github[2], "#181717"))]),
  discordlogo: icon("Discord", "nod", () => [group("translate(0)", path(marks.discord[0], "#5865f2"), path(marks.discord[1], white), path(marks.discord[2], white))]),
  xlogo: icon("X", "stamp", () => [dark(), ...marks.x.map((d) => fineLined(0.55, path(d, white)))]),
  linkedinlogo: icon("LinkedIn", "nod", () => [path(marks.linkedin[0], "#0a66c2"), path(marks.linkedin[1], white), path(marks.linkedin[3], white), path(marks.linkedin[2], white)]),
  googlelogo: icon("Google", "spring", () => [path(marks.google[2], "#fbbc05"), path(marks.google[1], "#ea4335"), path(marks.google[3], "#34a853"), path(marks.google[0], "#4285f4")]),
  youtubelogo: icon("YouTube", "stamp", () => [path(marks.youtube[0], "#ff0000"), path(marks.youtube[1], white)]),
  facebooklogo: icon("Facebook", "nod", () => [path(marks.facebook[0], "#0866ff"), path(marks.facebook[1], white)]),
  slacklogo: icon("Slack", "spring", () => [path(marks.slack[0], "#36c5f0"), path(marks.slack[1], "#2eb67d"), path(marks.slack[2], "#ecb22e"), path(marks.slack[3], "#e01e5a")]),
  dockerlogo: icon("Docker", "sway", () => [
    group("translate(0)", path(marks.docker[0], moby), path(marks.docker[1], white), group("translate(0)", dot(20.2, 40.54, 1.74, white), group("translate(0)", dot(20.2, 40.54, 1.03, moby), dot(20.8, 39.9, 0.46, white)))),
    ...[[9.26, 26.04], [15.23, 26.04], [21.2, 26.04], [27.17, 26.04], [33.07, 26.04], [15.23, 20.07], [21.2, 20.07], [27.17, 20.07], [27.17, 14.1]].map(([x, y]) => rect(x, y, 5.19, 5.19, 0, moby)),
  ]),
  instagramlogo: icon("Instagram", "stamp", () => [group("translate(0)", rect(8, 8, 48, 48, 14, white), path(marks.instagram[0], "#ff0069")), path(marks.instagram[1], "#ff0069"), path(marks.instagram[2], "#ff0069")]),
  telegramlogo: icon("Telegram", "sway", () => [dot(32, 32, 28, "#26a5e4"), path(marks.telegram[1], white)]),
  applelogo: icon("Apple logo", "nod", () => [dark(), path(marks.apple[0], white), path(marks.apple[1], white)]),
  microsoftlogo: icon("Microsoft", "spring", () => ["#f25022", "#7fba00", "#00a4ef", "#ffb900"].map((colour, i) => path(marks.microsoft[i], colour))),
  redditlogo: icon("Reddit", "nod", () => [path(marks.reddit[0], "#ff4500"), path(marks.reddit[1], white), group("translate(0)", path(marks.reddit[2], "#ff4500"), path(marks.reddit[3], "#ff4500")), path(marks.reddit[4], "#ff4500"), dot(42.24, 16.13, 4.67, white)]),
  vercellogo: icon("Vercel", "spring", () => [dark(), path(marks.vercel[0], white)]),
  androidlogo: icon("Android", "sway", () => [path(marks.android[0], "#3ddc84"), group("translate(0)", path(marks.android[1], "#202124"), path(marks.android[2], "#202124"))]),
  chromelogo: icon("Chrome", "spring", () => [path(marks.chrome[0], "#ea4335"), path(marks.chrome[1], "#fbbc04"), path(marks.chrome[2], "#34a853"), group("translate(0)", dot(32, 32, 14.1, white), dot(32, 32, 11.1, "#1a73e8"))]),
  npmlogo: icon("npm", "stamp", () => [path(marks.npm[0], "#cb3837"), path(marks.npm[1], white)]),
  wechatlogo: icon("WeChat", "nod", () => [group("translate(0)", path(marks.wechat[0], "#07c160"), dot(16.98, 20.33, 2.83, white), dot(31.03, 20.33, 2.83, white)), group("translate(0)", path(marks.wechat[1], "#07c160"), dot(37.82, 34.7, 2.36, white), dot(49.53, 34.7, 2.36, white))]),
  gitlablogo: icon("GitLab", "nod", () => [path(marks.gitlab[0], "#e24329"), path(marks.gitlab[1], "#fc6d26"), path(marks.gitlab[3], "#fc6d26"), path(marks.gitlab[2], "#fca326")]),
  cloudflarelogo: icon("Cloudflare", "sway", () => [path(marks.cloudflare[1], "#faae40"), path(marks.cloudflare[0], "#f38020")]),
  metalogo: icon("Meta", "spring", () => [path(marks.meta[0], "#0467df")]),
  nvidialogo: icon("NVIDIA", "nod", () => [fineLined(0.5, path(marks.nvidia[1], "#76b900")), fineLined(0.5, path(marks.nvidia[3], "#76b900")), group("translate(0)", fineLined(0.5, path(marks.nvidia[0], "#76b900")), fineLined(0.5, path(marks.nvidia[2], "#76b900")))]),
  paypallogo: icon("PayPal", "nod", () => [dark(white), path(marks.paypal[0], "#002991"), path(marks.paypal[1], "#60cdff"), path(marks.paypal[2], "#008cff")]),
  awslogo: icon("AWS", "nod", () => [dark("#232f3e"), fine(marks.aws[0], white), fine(marks.aws[1], white), fine(marks.aws[2], white), path(marks.aws[3], "#ff9900"), path(marks.aws[4], "#ff9900")]),
  whatsapplogo: icon("WhatsApp", "sway", () => [group("translate(0)", path(marks.whatsapp[2], white), path(marks.whatsapp[1], "#25d366")), path(marks.whatsapp[0], white)]),
  azurelogo: icon("Azure", "nod", () => [path(marks.azure[1], "#0c59a4"), path(marks.azure[0], "#0078d4"), path(marks.azure[2], "#32a8e6")]),
  figmalogo: icon("Figma", "spring", () => ["#f24e1e", "#ff7262", "#a259ff", "#1abcfe", "#0acf83"].map((colour, i) => path(marks.figma[i], colour))),
  tiktoklogo: icon("TikTok", "shake", () => [dark(), group("translate(-1.5 -1.1)", path(marks.tiktok[0], "#25f4ee")), group("translate(1.5 1.1)", path(marks.tiktok[0], "#fe2c55")), path(marks.tiktok[0], white)]),
  notionlogo: icon("Notion", "nod", () => [group("translate(0)", fineLined(0.6, path(marks.notion[3], "#000000")), fineLined(0.6, path(marks.notion[0], white)), fineLined(0.6, path(marks.notion[1], white))), fineLined(0.6, path(marks.notion[2], "#000000"))]),
  pinterestlogo: icon("Pinterest", "stamp", () => [dot(32, 32, 28, "#bd081c"), path(marks.pinterest[0], white)]),
  stripelogo: icon("Stripe", "nod", () => [dark("#635bff"), path(marks.stripe[0], white)]),
  gmaillogo: icon("Gmail", "nod", () => [path(marks.gmail[0], "#4285f4"), path(marks.gmail[1], "#34a853"), path(marks.gmail[2], "#fbbc04"), path(marks.gmail[3], "#ea4335"), path(marks.gmail[4], "#c5221f")]),
  spotifylogo: icon("Spotify", "sway", () => [path(marks.spotify[0], "#1ed760"), path(marks.spotify[1], "#121212"), path(marks.spotify[2], "#121212"), path(marks.spotify[3], "#121212")]),
  twitchlogo: icon("Twitch", "shake", () => [path(marks.twitch[2], "#9146ff"), path(marks.twitch[3], white), group("translate(0)", path(marks.twitch[0], "#9146ff"), path(marks.twitch[1], "#9146ff"))]),
  dropboxlogo: icon("Dropbox", "spring", () => marks.dropbox.map((d) => path(d, "#0061ff"))),
  atlassianlogo: icon("Atlassian", "spring", () => marks.atlassian.map((d) => path(d, "#0052cc"))),
  supabaselogo: icon("Supabase", "stamp", () => marks.supabase.map((d) => path(d, "#3fcf8e"))),
  hubspotlogo: icon("HubSpot", "spring", () => [path(marks.hubspot[0], "#ff7a59")]),
  mediumlogo: icon("Medium", "nod", () => [dark(), ...marks.medium.map((d) => path(d, white))]),
  amazonlogo: icon("Amazon", "nod", () => [dark(white), path(marks.amazon[0], "#000000"), path(marks.amazon[1], "#ff9900"), path(marks.amazon[2], "#ff9900")]),
  shopifylogo: icon("Shopify", "sway", () => [path(marks.shopify[0], "#5e8e3e"), path(marks.shopify[1], "#95bf47"), path(marks.shopify[2], white)]),
  linearlogo: icon("Linear", "spring", () => marks.linear.map((d) => fineLined(0.6, path(d, "#5e6ad2")))),
  zoomlogo: icon("Zoom", "spring", () => [dark("#0b5cff"), ...marks.zoom.map((d) => fine(d, white))]),
  mastercardlogo: icon("Mastercard", "spring", () => [dot(20.92, 32, 17.92, "#eb001b"), dot(43.08, 32, 17.92, "#f79e1b"), path("M32 17.92C36.32 21.32 38.83 26.51 38.83 32.00C38.83 37.49 36.32 42.68 32.00 46.08C27.68 42.68 25.17 37.49 25.17 32.00C25.17 26.51 27.68 21.32 32.00 17.92Z", "#ff5f00")]),
  canvalogo: icon("Canva", "nod", () => [path(marks.canva[0], "#00c4cc"), fine(marks.canva[1], white)]),
  visalogo: icon("Visa", "nod", () => [dark("#1a1f71"), ...marks.visa.map((d) => fine(d, white))]),
  salesforcelogo: icon("Salesforce", "sway", () => [path(marks.salesforce[0], "#00a1e0"), fine(marks.salesforce[1], white)]),
  adobelogo: icon("Adobe", "spring", () => marks.adobe.map((d) => path(d, "#ff0000"))),
  netflixlogo: icon("Netflix", "stamp", () => [path(marks.netflix[2], "#b1060f"), path(marks.netflix[1], "#b1060f"), path(marks.netflix[0], "#e50914")]),
  openailogo: icon("OpenAI", "spring", () => [dark(), fine(marks.openai[0], white)]),
  claudelogo: icon("Claude", "spring", () => [fineLined(0.55, path(marks.claude[0], "#d97757"))]),
  geminilogo: icon("Gemini", "spring", () => [path(marks.gemini[0], "#3186ff")]),
  deepseeklogo: icon("DeepSeek", "sway", () => [path(marks.deepseek[0], "#4d6bfe")]),
  groklogo: icon("Grok", "spring", () => [dark(), path(marks.grok[0], white), path(marks.grok[1], white)]),
  perplexitylogo: icon("Perplexity", "nod", () => [sheeted(fine(marks.perplexity[0], "#20b8cd"))]),
  mistrallogo: icon("Mistral", "sway", () => ["#ffd800", "#ffaf00", "#ff8205", "#fa500f", "#e10500"].map((colour, i) => path(marks.mistral[i], colour))),
  huggingfacelogo: icon("Hugging Face", "nod", () => [path(marks.huggingface[0], "#ff9d0b"), fineLined(0, path(marks.huggingface[3], "#ffd21e")), fineLined(0.6, path(marks.huggingface[1], "#ffd21e")), fineLined(0.6, path(marks.huggingface[2], "#ffd21e")), fine(marks.huggingface[4], "#3a3b45"), path(marks.huggingface[5], "#ff9d0b"), path(marks.huggingface[6], "#ff9d0b"), group("translate(0)", fine(marks.huggingface[8], "#3a3b45"), fine(marks.huggingface[7], "#3a3b45"))]),
  midjourneylogo: icon("Midjourney", "sway", () => [dark(white), fine(marks.midjourney[0], "#000000"), fine(marks.midjourney[1], "#000000"), fine(marks.midjourney[2], "#000000")]),
  elevenlabslogo: icon("ElevenLabs", "spring", () => [dark(), path(marks.elevenlabs[0], white), path(marks.elevenlabs[1], white)]),
};
