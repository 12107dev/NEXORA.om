/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Plausible (or compatible) analytics domain, e.g. "nexora.om". Leave empty to disable analytics. */
  readonly VITE_ANALYTICS_DOMAIN?: string;
  /** Analytics script URL. Defaults to Plausible's hosted script. */
  readonly VITE_ANALYTICS_SRC?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
