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
  WORKER_NAME?: string;
  DEFAULT_PROXY_COUNTRY?: string;
  DEFAULT_PROXY_IP?: string;
}

export interface UserRecord {
  id: number;
  username: string;
  uuid: string;
  protocol: 'vless' | 'trojan' | 'both';
  limit_gb: number;
  used_bytes: number;
  expiry_ts: number; // unix ms, 0 = unlimited
  is_active: number; // 1 or 0
  proxy_country: string; // e.g. 'AUTO', 'DE', 'NL', 'US', 'FI', 'GB', etc.
  custom_proxy_ip: string;
  clean_ips: string; // comma or newline separated clean CF IPs
  ports: string; // e.g. '443,8443,2053,2083,2087,2096'
  fragment_enabled: number;
  ech_enabled: number;
  note: string;
  created_at: number;
  last_seen: number;
}

export interface ProxyPoolEntry {
  id?: number;
  address: string; // ip:port
  country: string;
  latency_ms: number;
  is_healthy: number;
  updated_at: number;
}

export interface PanelSettings {
  theme: 'crimson' | 'midnight' | 'emerald' | 'violet' | 'amber' | 'light';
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
  anti_abuse_strict: string; // '1' | '0'
  tg_proxy_enabled: string; // '1' | '0'
  tg_proxy_secret: string;
  cf_account_id: string;
  cf_api_token: string;
  worker_name: string;
}
