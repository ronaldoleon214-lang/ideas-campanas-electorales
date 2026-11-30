// Bridge to the LeadConnector chat widget (bottom-right bubble) loaded in index.html.

type LeadConnectorApi = {
  chatWidget?: {
    isLoaded?: () => boolean;
    openWidget?: () => void;
  };
};

declare global {
  interface Window {
    leadConnector?: LeadConnectorApi;
  }
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function findDeep<T extends Element>(root: ParentNode, selector: string): T | null {
  const direct = root.querySelector<T>(selector);
  if (direct) return direct;
  for (const el of Array.from(root.querySelectorAll("*"))) {
    if (el.shadowRoot) {
      const found = findDeep<T>(el.shadowRoot, selector);
      if (found) return found;
    }
  }
  return null;
}

async function waitFor<T>(get: () => T | null | undefined, timeoutMs = 8000): Promise<T | null> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const value = get();
    if (value) return value;
    await wait(150);
  }
  return null;
}

/** Opens the chat widget and sends `text` as the visitor's message. */
export async function askChatWidget(text: string, autoSend = true): Promise<boolean> {
  const api = await waitFor(() => window.leadConnector?.chatWidget?.openWidget && window.leadConnector.chatWidget);
  if (!api?.openWidget) return false;

  api.openWidget();

  const widgetRoot = () => document.querySelector("chat-widget")?.shadowRoot ?? null;
  const textarea = await waitFor(() => {
    const root = widgetRoot();
    return root ? findDeep<HTMLTextAreaElement>(root, "textarea") : null;
  });
  if (!textarea) return false;

  const ionTextarea = textarea.closest("ion-textarea") as (HTMLElement & { value?: string }) | null;
  if (ionTextarea) ionTextarea.value = text;
  textarea.value = text;
  textarea.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
  textarea.focus();

  if (!autoSend) return true;

  const sendButton = await waitFor(() => {
    const root = widgetRoot();
    const btn = root ? findDeep<HTMLButtonElement>(root, ".live-chat-send-button") : null;
    return btn && !btn.disabled ? btn : null;
  }, 4000);
  if (!sendButton) return true; // text stays prefilled; visitor can press send
  sendButton.click();
  return true;
}
