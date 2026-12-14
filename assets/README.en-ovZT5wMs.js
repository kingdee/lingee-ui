import{t as e}from"./jsx-runtime-OQpaS_Dv.js";var t=e(),n=void 0;function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(n.p,{children:[`A page talks to a Lingee host (WebUI or the desktop client) through one of three entry points. This page lists what each hosting environment supports and how to call it. For parameter and return details, see the `,(0,t.jsx)(n.a,{href:`#/bridge-test`,children:`bridge test page`}),`, or ask your Lingee contact for the integration guide of each capability.`]}),`
`,(0,t.jsx)(n.h2,{children:`Entry points`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Entry point`}),(0,t.jsx)(n.th,{children:`What it is`}),(0,t.jsx)(n.th,{children:`How to get it`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[`SDK `,(0,t.jsx)(n.code,{children:`lwb`})]}),(0,t.jsx)(n.td,{children:`A script loaded by the page. It detects the hosting environment and picks the channel. Fully available inside an iframe; only partly covered on top-level pages in the client (see the capability table)`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`<script src="https://<Lingee domain>/auth/lingee-web-bridge.js">`}),`, see "Integration" on the `,(0,t.jsx)(n.a,{href:`#/bridge-test`,children:`bridge test page`})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`window.lingeeBridge`})}),(0,t.jsx)(n.td,{children:`The client shell bridge. Same name and signatures everywhere; each environment only exposes the methods it supports`}),(0,t.jsx)(n.td,{children:`Injected by the client before page scripts run, no setup needed`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`_CloudHubJSBridge`})}),(0,t.jsx)(n.td,{children:`The legacy Yunzhijia bridge used by mini apps`}),(0,t.jsx)(n.td,{children:`Injected by the client. Maintained as is; new Lingee capabilities are not added to it`})]})]})]}),`
`,(0,t.jsx)(n.h2,{children:`Who hosts the page`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Environment`}),(0,t.jsx)(n.th,{children:`Examples`}),(0,t.jsx)(n.th,{children:`Entry points available`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`WebUI iframe`}),(0,t.jsx)(n.td,{children:`Custom menus in the browser; menus opened as iframe in the client; embedded pages such as the knowledge base`}),(0,t.jsx)(n.td,{children:`SDK`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Client webview`}),(0,t.jsx)(n.td,{children:`Menus opened as webview, menus of the build channel, WebUI itself`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`window.lingeeBridge`}),` (full), SDK`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Client mini app`}),(0,t.jsx)(n.td,{children:`Mini apps inside the dashboard such as calendar and knowledge base; standalone mini app windows`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`window.lingeeBridge`}),` (subset, newer clients only), `,(0,t.jsx)(n.code,{children:`_CloudHubJSBridge`}),`, SDK`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`No host`}),(0,t.jsx)(n.td,{children:`Opened directly in a browser; embedded in another system such as the admin console`}),(0,t.jsx)(n.td,{children:`None, use the page's own implementation`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`Detect capabilities by checking the method, for example `,(0,t.jsx)(n.code,{children:`typeof window.lingeeBridge?.openPersonPicker === "function"`}),`. Do not check whether `,(0,t.jsx)(n.code,{children:`window.lingeeBridge`}),` exists: mini apps have the object too, just with fewer methods.`]}),`
`,(0,t.jsx)(n.h2,{children:`Basic usage`}),`
`,(0,t.jsx)(n.p,{children:`The approaches below can be combined. Whichever you use, keep an implementation ready for when there is no host.`}),`
`,(0,t.jsx)(n.h3,{children:`Pages using lingee-ui`}),`
`,(0,t.jsxs)(n.p,{children:[`Toasts, confirm dialogs and host modals need no direct bridge calls. lingee-ui checks for a host first, hands rendering to it when possible and renders locally otherwise. No setup is needed inside an iframe; on top-level pages in the client (webview, mini app), set `,(0,t.jsx)(n.code,{children:`site="lingee"`}),` on `,(0,t.jsx)(n.code,{children:`LingeeProvider`}),`.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-tsx`,children:`<LingeeProvider site="lingee">
  <App />
</LingeeProvider>

// Call sites stay as they are
toast.success("Saved");
const confirmed = await Dialog.confirm({ title: "Delete this record?", okText: "Delete", okDanger: true });
`})}),`
`,(0,t.jsx)(n.h3,{children:`Using the SDK`}),`
`,(0,t.jsxs)(n.p,{children:[`After loading the script, call `,(0,t.jsx)(n.code,{children:`window.lwb`}),` directly; no `,(0,t.jsx)(n.code,{children:`init()`}),` is needed. Without a host, request methods return `,(0,t.jsx)(n.code,{children:`ok: false`}),` or `,(0,t.jsx)(n.code,{children:`false`}),`; plug in your own implementation there. TypeScript declarations are under "Integration" on the `,(0,t.jsx)(n.a,{href:`#/bridge-test`,children:`bridge test page`}),`.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-html`,children:`<script src="https://<Lingee domain>/auth/lingee-web-bridge.js"><\/script>
`})}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-js`,children:`const context = lwb.getHostContext(); // theme, language, tenant edition and more; see "Host context" below

const res = await lwb.openPersonPicker({ mode: "multiple", max: 20 });
if (!res.ok) openMyPicker(); // no host, or the host does not support it
else if (!res.closed) save(res.result); // [{ type, id, name, ... }]

if (!lwb.showHostToast("Saved", { level: "success" })) showMyToast("Saved");
`})}),`
`,(0,t.jsxs)(n.p,{children:[`Everything in the SDK works inside an iframe. On top-level pages in the client, the SDK only covers the cells marked "Same as iframe" in the capability table; toasts, the person picker and host modals return a failure there, so call `,(0,t.jsx)(n.code,{children:`window.lingeeBridge`}),` instead.`]}),`
`,(0,t.jsx)(n.h3,{children:`Calling window.lingeeBridge directly`}),`
`,(0,t.jsxs)(n.p,{children:[`The client injects it before page scripts run, no setup needed. Check the method before calling it. When the page is not inside the dashboard (standalone window, built-in browser), toasts reject and confirm dialogs return `,(0,t.jsx)(n.code,{children:`ok: false`}),`; fall back to your own implementation in both cases.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-js`,children:`const bridge = window.lingeeBridge;

async function notify(content) {
  if (typeof bridge?.showToast === "function") {
    try {
      const res = await bridge.showToast({ level: "success", content });
      if (res.ok) return;
    } catch {}
  }
  showMyToast(content);
}

if (typeof bridge?.showConfirm === "function") {
  const res = await bridge.showConfirm({ title: "Delete this record?", confirmText: "Delete", variant: "danger" });
  if (res.ok === false) openMyConfirm(); // the host does not render it
  else if (res.confirmed) remove();
}
`})}),`
`,(0,t.jsxs)(n.p,{children:[`The person picker `,(0,t.jsx)(n.code,{children:`bridge.openPersonPicker(options)`}),` takes the same options and returns the same result as the SDK.`]}),`
`,(0,t.jsx)(n.h3,{children:`One codebase for both iframe and client`}),`
`,(0,t.jsxs)(n.p,{children:[`Check for an iframe first, then for the shell bridge. Iframes inside WebUI in the client can also see `,(0,t.jsx)(n.code,{children:`window.lingeeBridge`}),`, but their host is WebUI, so go through the SDK.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-js`,children:`async function pickPersons(options) {
  if (window.parent !== window) {
    return window.lwb ? lwb.openPersonPicker(options) : { ok: false };
  }
  const bridge = window.lingeeBridge;
  if (typeof bridge?.openPersonPicker === "function") return bridge.openPersonPicker(options);
  return { ok: false };
}
`})}),`
`,(0,t.jsx)(n.h3,{children:`Mini apps`}),`
`,(0,t.jsxs)(n.p,{children:[`In mini apps, `,(0,t.jsx)(n.code,{children:`window.lingeeBridge`}),` requires a newer client and only has the methods listed in the capability table. Older clients do not have the object; keep using the existing Yunzhijia bridge calls there. Starting a chat with a knowledge item, for example:`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-js`,children:`const doc = { id: "doc_1", name: "Document 1.pdf", format: "pdf" };
const bridge = window.lingeeBridge;
if (typeof bridge?.openChatWithKnowledge === "function") {
  bridge.openChatWithKnowledge(doc).catch(() => {}); // rejects when id is invalid
} else {
  legacyOpenChat(doc); // older clients: keep the call from the integration doc
}
`})}),`
`,(0,t.jsx)(n.h3,{children:`Host context`}),`
`,(0,t.jsxs)(n.p,{children:[`The host sends the theme, UI language, AI reply language, region and tenant edition as one object. Pages read it the same way in a WebUI iframe, a client webview and a client mini app; no `,(0,t.jsx)(n.code,{children:`init()`}),` is needed.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-js`,children:`const context = lwb.getHostContext(); // null when there is no host
// {
//   version: 1,
//   theme: { resolved, preference, followable, runtime } | null, // resolved: light / dark / warm
//   lang: "zh-CN" | "en-US" | "zh-TW" | null,                    // UI language
//   llmResponseLanguage: string | null,                          // AI reply language
//   region: "CN" | "GLOBAL" | null,                              // deployment region
//   edition: "PERSONAL" | "ENTERPRISE" | null,                   // tenant edition
// }

// Called once right away with the current value (prev is null), then whenever any field changes
lwb.onHostContextChange((next, prev) => {
  // Follow the theme: use resolved when the host allows it, otherwise stay light. Move styles to --lg-g-* semantic tokens first
  const theme = next.theme?.followable ? next.theme.resolved : "light";
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme === "dark" ? "dark" : "light";

  // Compare with the previous value when only some fields matter
  if (next.edition !== prev?.edition) togglePersonalEntry(next.edition === "PERSONAL");
});
`})}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`A single `,(0,t.jsx)(n.code,{children:`null`}),` field means the host does not have the value yet or does not provide it, for example `,(0,t.jsx)(n.code,{children:`edition`}),` before sign-in. Keep the page's defaults and wait for the next update; do not guess from `,(0,t.jsx)(n.code,{children:`prefers-color-scheme`}),` or `,(0,t.jsx)(n.code,{children:`navigator.language`}),`.`]}),`
`,(0,t.jsx)(n.li,{children:`The tenant edition may arrive after the page loads. Subscribe to changes to detect the personal edition instead of reading it once on the first frame.`}),`
`,(0,t.jsxs)(n.li,{children:[`Value sets only grow: for the theme only `,(0,t.jsx)(n.code,{children:`dark`}),` means dark (`,(0,t.jsx)(n.code,{children:`warm`}),` is also a light background), for the edition only `,(0,t.jsx)(n.code,{children:`PERSONAL`}),` means personal; treat any other value as the default.`]}),`
`,(0,t.jsxs)(n.li,{children:[`Client pages that do not load the SDK, such as mini apps, call `,(0,t.jsx)(n.code,{children:`window.lingeeBridge.getHostContext()`}),` / `,(0,t.jsx)(n.code,{children:`onHostContextChange()`}),` directly with the same signatures.`]}),`
`,(0,t.jsxs)(n.li,{children:[`This needs a newer host and a newer script; check `,(0,t.jsx)(n.code,{children:`typeof window.lwb?.getHostContext === "function"`}),` before calling.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{children:`Capabilities`}),`
`,(0,t.jsxs)(n.p,{children:[`"—" means the environment does not offer the capability. In the mini app column, `,(0,t.jsx)(n.code,{children:`lingeeBridge`}),` methods require a newer client; older clients only have the existing Yunzhijia bridge capabilities.`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Capability`}),(0,t.jsx)(n.th,{children:`WebUI iframe`}),(0,t.jsx)(n.th,{children:`Client webview`}),(0,t.jsx)(n.th,{children:`Client mini app`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Host context (theme, UI language, AI reply language, region, tenant edition)`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`lwb.getHostContext`}),` / `,(0,t.jsx)(n.code,{children:`onHostContextChange`})]}),(0,t.jsxs)(n.td,{children:[`Same as iframe (the SDK reads the shell bridge), or call `,(0,t.jsx)(n.code,{children:`lingeeBridge.getHostContext`}),` / `,(0,t.jsx)(n.code,{children:`onHostContextChange`}),` directly`]}),(0,t.jsx)(n.td,{children:`Same as webview`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Sidebar state`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`lwb.getHostSidebarState`}),` / `,(0,t.jsx)(n.code,{children:`onHostSidebarChange`})]}),(0,t.jsxs)(n.td,{children:[`Same as iframe, or call the same methods on `,(0,t.jsx)(n.code,{children:`lingeeBridge`})]}),(0,t.jsx)(n.td,{children:`—`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Toast`}),(0,t.jsxs)(n.td,{children:[`lingee-ui `,(0,t.jsx)(n.code,{children:`toast.*`}),`; `,(0,t.jsx)(n.code,{children:`lwb.showHostToast`})]}),(0,t.jsxs)(n.td,{children:[`lingee-ui `,(0,t.jsx)(n.code,{children:`toast.*`}),`; `,(0,t.jsx)(n.code,{children:`lingeeBridge.showToast`}),` / `,(0,t.jsx)(n.code,{children:`showActionToast`}),` / `,(0,t.jsx)(n.code,{children:`dismissToast`})]}),(0,t.jsxs)(n.td,{children:[`Same as webview, rendered by the host only inside the dashboard; older clients use the Yunzhijia bridge `,(0,t.jsx)(n.code,{children:`toast`})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Confirm dialog`}),(0,t.jsxs)(n.td,{children:[`lingee-ui `,(0,t.jsx)(n.code,{children:`Dialog.confirm`})]}),(0,t.jsxs)(n.td,{children:[`lingee-ui `,(0,t.jsx)(n.code,{children:`Dialog.confirm`}),`; `,(0,t.jsx)(n.code,{children:`lingeeBridge.showConfirm`})]}),(0,t.jsx)(n.td,{children:`Same as webview, rendered by the host only inside the dashboard`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Host modal`}),(0,t.jsxs)(n.td,{children:[`lingee-ui `,(0,t.jsx)(n.code,{children:`Dialog`}),` with `,(0,t.jsx)(n.code,{children:`hostModal`}),`; `,(0,t.jsx)(n.code,{children:`lwb.openHostModal`})]}),(0,t.jsxs)(n.td,{children:[`lingee-ui `,(0,t.jsx)(n.code,{children:`Dialog`}),` with `,(0,t.jsx)(n.code,{children:`hostModal`}),`; `,(0,t.jsx)(n.code,{children:`lingeeBridge.openHostModal`})]}),(0,t.jsx)(n.td,{children:`—`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Standalone window`}),(0,t.jsx)(n.td,{children:`—`}),(0,t.jsxs)(n.td,{children:[`lingee-ui `,(0,t.jsx)(n.code,{children:`Dialog`}),` with `,(0,t.jsx)(n.code,{children:`hostModal.window`}),`, see "Client standalone window" in `,(0,t.jsx)(n.a,{href:`#/components/dialog`,children:`Dialog`})]}),(0,t.jsx)(n.td,{children:`—`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Person picker`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`lwb.openPersonPicker`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`lingeeBridge.openPersonPicker`})}),(0,t.jsxs)(n.td,{children:[`Same as webview; older clients use the Yunzhijia bridge `,(0,t.jsx)(n.code,{children:`selectPersonsV2`})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Image preview (covers the host sidebar)`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`lwb.previewImages`}),`, rendered by WebUI, handed to the client inside the client`]}),(0,t.jsxs)(n.td,{children:[`Same as iframe (the SDK reads the shell bridge), or call `,(0,t.jsx)(n.code,{children:`lingeeBridge.previewImages`}),` directly; pages inside the dashboard only`]}),(0,t.jsx)(n.td,{children:`—`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Image viewer (client standalone window)`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`lwb.openImageViewer`}),`, only under WebUI inside the client`]}),(0,t.jsxs)(n.td,{children:[`Same as iframe, or call `,(0,t.jsx)(n.code,{children:`lingeeBridge.openImageViewer`}),` directly`]}),(0,t.jsxs)(n.td,{children:[`Same as webview; older clients use the Yunzhijia bridge `,(0,t.jsx)(n.code,{children:`previewImage`})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Open external link`}),(0,t.jsx)(n.td,{children:`—`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`lingeeBridge.openLink`})}),(0,t.jsxs)(n.td,{children:[`Yunzhijia bridge `,(0,t.jsx)(n.code,{children:`openDefaultBrowser`})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Screenshot (select and annotate, the image comes back to the page)`}),(0,t.jsx)(n.td,{children:`—`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`lingeeBridge.startScreenshot`}),`, screenshot settings via `,(0,t.jsx)(n.code,{children:`getScreenshotSettings`}),` / `,(0,t.jsx)(n.code,{children:`setScreenshotSettings`}),`; Lingee's own pages only`]}),(0,t.jsx)(n.td,{children:`—`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`In-app navigation`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`lwb.requestNavigate`})}),(0,t.jsx)(n.td,{children:`Same as iframe, custom menus only`}),(0,t.jsx)(n.td,{children:`—`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Re-authorize, report page error`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`lwb.requestReauth`}),` / `,(0,t.jsx)(n.code,{children:`reportPageError`})]}),(0,t.jsx)(n.td,{children:`Same as iframe, custom menus only`}),(0,t.jsx)(n.td,{children:`—`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Development session`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`lwb.openDevelopmentSession`})}),(0,t.jsx)(n.td,{children:`Same as iframe, custom menus only`}),(0,t.jsx)(n.td,{children:`—`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Chat with a knowledge item`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`lwb.requestOpenChatWithKnowledge`}),`, knowledge base embed only`]}),(0,t.jsx)(n.td,{children:`—`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`lingeeBridge.openChatWithKnowledge`}),`, or same as iframe; knowledge base inside the dashboard only`]})]})]})]}),`
`,(0,t.jsx)(n.h2,{children:`Conventions`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`Calls never throw when there is no host: requests return `,(0,t.jsx)(n.code,{children:`ok: false`}),` or `,(0,t.jsx)(n.code,{children:`false`}),`, state getters return `,(0,t.jsx)(n.code,{children:`null`}),`. Business features such as the person picker need a fallback.`]}),`
`,(0,t.jsxs)(n.li,{children:[`lingee-ui `,(0,t.jsx)(n.code,{children:`toast.*`}),`, `,(0,t.jsx)(n.code,{children:`Dialog.confirm`}),` and `,(0,t.jsx)(n.code,{children:`Dialog`}),` with `,(0,t.jsx)(n.code,{children:`hostModal`}),` hand rendering to the host automatically, call sites stay unchanged. On top-level pages in the client, set `,(0,t.jsx)(n.code,{children:`site="lingee"`}),` on `,(0,t.jsx)(n.code,{children:`LingeeProvider`}),`.`]}),`
`,(0,t.jsx)(n.li,{children:`In the client, toasts, confirm dialogs, host modals and image previews are rendered by the dashboard and only work for pages inside it. In standalone windows and the built-in browser they return a failure and the caller renders locally.`}),`
`,(0,t.jsxs)(n.li,{children:[`For image previews, the SDK reads each `,(0,t.jsx)(n.code,{children:`url`}),` item into image data inside the page before handing it to the host, so the page must be able to read the image (same origin, or the server allows cross-origin requests). The image viewer only takes http(s) URLs and loads them directly in its window.`]}),`
`,(0,t.jsxs)(n.li,{children:[`The SDK ships with the standalone login app and `,(0,t.jsx)(n.code,{children:`lwb.version`}),` is its build time; client capabilities ship with the client. Check the method before calling newer capabilities. Mini app pages in older clients have no `,(0,t.jsx)(n.code,{children:`window.lingeeBridge`}),`.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{children:`Detailed docs`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.a,{href:`#/bridge-test`,children:`Bridge test page`}),`: sample code and live tests for each SDK capability; point a custom menu at it to verify.`]}),`
`,(0,t.jsx)(n.li,{children:`Ask your Lingee contact for the integration guide of each capability (parameters, results, differences between environments).`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(r,{...e})}):r(e)}export{i as default,n as frontmatter};