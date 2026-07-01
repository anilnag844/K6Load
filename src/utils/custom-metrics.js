import { Counter, Trend, Rate, Gauge } from 'k6/metrics';

export const loginSuccessCount   = new Counter('login_success_total');
export const tokenExtractionRate = new Rate('token_extraction_success_rate');
export const authFlowDuration    = new Trend('auth_flow_duration_ms', true);
export const activeVirtualUsers  = new Gauge('active_virtual_users');

export const pageLoadErrors = new Counter('browser_page_load_errors');
export const lcpPassRate    = new Rate('lcp_good_rate');
