export const PANEL_VERSION = '8.1.15';

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  run<T = Record<string, unknown>>(): Promise<{ success: boolean; meta?: Record<string, unknown>; results?: T[] }>;
  all<T = Record<string, unknown>>(): Promise<{ success: boolean; results: T[] }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = Record<string, unknown>>(statements: D1PreparedStatement[]): Promise<Array<{ success: boolean; results?: T[] }>>;
  exec(query: string): Promise<{ count: number; duration: number }>;
}

export interface KVNamespace {
  get(key: string, type?: 'text' | 'json'): Promise<any>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
}

export interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

export interface Env {
  DB?: D1Database;
  KV?: KVNamespace;
  PANEL_PATH?: string;
  SUB_PATH?: string;
  ADMIN_PASSWORD?: string;
  SESSION_SECRET?: string;
  CAMOUFLAGE_MODE?: string;
  CAMOUFLAGE_URL?: string;
  CF_API_TOKEN?: string;
  CF_ACCOUNT_ID?: string;
  CF_DEPLOY_TARGET?: string;
  WORKER_NAME?: string;
  DEFAULT_PROXY_COUNTRY?: string;
  DEFAULT_PROXY_IP?: string;
  DEFAULT_DIAL_MODE?: string;
  // CFnew-compatible core env aliases (optional fallbacks when not overridden in D1/UI)
  P?: string;
  p?: string;
  S?: string;
  s?: string;
  QJ?: string;
  qj?: string;
  WK?: string;
  wk?: string;
  RM?: string;
  rm?: string;
  FREE_CPU?: string;
  freeCpu?: string;
}

export type UserProtocol = 'vless' | 'trojan' | 'xhttp' | 'ss' | 'swarm' | 'both' | 'all';

export interface UserRecord {
  id: number;
  username: string;
  uuid: string;
  protocol: UserProtocol;
  limit_gb: number;
  used_bytes: number;
  expiry_ts: number;
  is_active: number;
  proxy_country: string;
  custom_proxy_ip: string;
  clean_ips: string;
  ports: string;
  fragment_enabled: number;
  ech_enabled: number;
  note: string;
  created_at: number;
  last_seen: number;
  extra_cfg?: string;
}

export interface ProxyPoolEntry {
  id?: number;
  address: string;
  country: string;
  latency_ms: number;
  is_healthy: number;
  updated_at: number;
}

export interface PanelSettings {
  theme: string;
  ui_mode?: string;
  camouflage_mode: 'status' | 'blog' | 'nginx' | 'proxy';
  camouflage_url: string;
  panel_path: string;
  sub_path: string;
  default_proxy_country: string;
  default_clean_ips: string;
  default_ports: string;
  fragment_length: string;
  fragment_interval: string;
  fragment_packets: string;
  ech_domain: string;
  doh_url: string;
  anti_abuse_strict: string;
  tg_proxy_enabled: string;
  tg_proxy_secret: string;
  cf_account_id: string;
  cf_api_token: string;
  worker_name: string;
  allow_preferred_api?: string;
  nat64_enabled?: string;
  nat64_prefix?: string;
  ws_early_data?: string;
  node_prefix?: string;
  max_sub_nodes?: string;
  block_scanners?: string;
  worker_egress_region?: string;
  auto_prune_dead?: string;
  auto_heal_proxy?: string;
}
