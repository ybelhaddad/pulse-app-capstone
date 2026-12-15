export interface PulseItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  icon: string;
  image: string;
  description: string;
}

export const PULSE_ITEMS: PulseItem[] = [
  {
    id: '1',
    title: 'Cloud Sync Engine',
    subtitle: 'Automated local-to-cloud backup',
    category: 'Infrastructure',
    icon: 'cloud_sync',
    image: '/src/assets/images/cloud_sync_engine_1797347019365.jpg',
    description:
      'Cloud Sync Engine keeps your local device storage and remote workspace aligned in real time. It automatically resolves conflicts, compresses delta payloads, and preserves offline edits until connectivity returns.',
  },
  {
    id: '2',
    title: 'API Gateway Monitor',
    subtitle: 'Real-time endpoint latency tracking',
    category: 'Observability',
    icon: 'monitoring',
    image: '/src/assets/images/api_gateway_monitor_1797347020611.jpg',
    description:
      'API Gateway Monitor continuously tracks REST endpoint latency, status codes, and upstream throughput across distributed edge nodes with instant anomaly detection.',
  },
  {
    id: '3',
    title: 'Smart Alert Rules',
    subtitle: 'Custom threshold push notifications',
    category: 'Automation',
    icon: 'notifications_active',
    image: '/src/assets/images/smart_alert_rules_1797347021842.jpg',
    description:
      'Smart Alert Rules lets you define multi-condition triggers and threshold alerts that dispatch browser push notifications and in-app banners the moment metrics cross operational limits.',
  },
  {
    id: '4',
    title: 'Offline Cache Store',
    subtitle: 'Fast local storage for saved items',
    category: 'Storage',
    icon: 'database',
    image: '/src/assets/images/offline_cache_store_1797347020988.jpg',
    description:
      'Offline Cache Store persists your favorite modules, user preferences, and API feed snapshots directly in browser localStorage for instant zero-latency access anywhere.',
  },
];
