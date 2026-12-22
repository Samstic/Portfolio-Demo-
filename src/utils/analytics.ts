// Real-time Visitor & Site Telemetry Engine
// Handles persistent local tracking of views, events, device stats, and alerts

export interface VisitorLog {
  id: string;
  timestamp: string;
  browser: string;
  os: string;
  device: 'Desktop' | 'Mobile' | 'Tablet';
  location: string;
  pageSection: string;
  referrer: string;
  action: string;
}

export interface AdminAlert {
  id: string;
  timestamp: string;
  type: 'inquiry' | 'security' | 'system' | 'interaction';
  title: string;
  message: string;
  read: boolean;
  severity: 'low' | 'medium' | 'high';
}

export interface AnalyticsMetrics {
  totalViews: number;
  uniqueVisitors: number;
  bounceRate: number;
  avgDuration: string;
  dailyStats: { date: string; views: number; visitors: number; inquiries: number }[];
  visitorLogs: VisitorLog[];
  alerts: AdminAlert[];
}

const REGIONS = ['New York, US', 'London, UK', 'Tokyo, JP', 'Berlin, DE', 'Paris, FR', 'Lagos, NG', 'Sydney, AU', 'Toronto, CA'];
const BROWSERS = ['Chrome', 'Safari', 'Firefox', 'Edge'];
const OS_LIST = ['macOS', 'Windows', 'iOS', 'Android', 'Linux'];
const REFERRERS = ['Google Search', 'Direct Link', 'LinkedIn Ref', 'GitHub Workspace', 'Behance Profile', 'Dribbble Port'];

// Seed realistic data for the last 7 days to give the dashboard initial substance
function getInitialAnalytics(): AnalyticsMetrics {
  const dailyStats = [];
  const visitorLogs: VisitorLog[] = [];
  const alerts: AdminAlert[] = [];

  const now = new Date();
  
  // Create 7 days of daily history
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    
    // Gradual variance
    const multiplier = 1 + Math.sin(i * 1.5) * 0.3;
    const views = Math.floor((120 + Math.random() * 50) * multiplier);
    const visitors = Math.floor(views * (0.6 + Math.random() * 0.1));
    const inquiries = Math.floor(visitors * (0.05 + Math.random() * 0.04));
    
    dailyStats.push({
      date: dateStr,
      views,
      visitors,
      inquiries
    });
  }

  // Create mock logs for historical consistency
  for (let i = 0; i < 18; i++) {
    const logDate = new Date(now);
    logDate.setMinutes(now.getMinutes() - (i * 45 + Math.floor(Math.random() * 30)));
    
    visitorLogs.push({
      id: `vis-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: logDate.toISOString(),
      browser: BROWSERS[Math.floor(Math.random() * BROWSERS.length)],
      os: OS_LIST[Math.floor(Math.random() * OS_LIST.length)],
      device: Math.random() > 0.65 ? (Math.random() > 0.5 ? 'Mobile' : 'Tablet') : 'Desktop',
      location: REGIONS[Math.floor(Math.random() * REGIONS.length)],
      pageSection: ['hero', 'services', 'work', 'about', 'inquiry'][Math.floor(Math.random() * 5)],
      referrer: REFERRERS[Math.floor(Math.random() * REFERRERS.length)],
      action: Math.random() > 0.5 ? 'Project Click' : 'Page Navigation'
    });
  }

  // Pre-bake alerts
  alerts.push(
    {
      id: 'alt-1',
      timestamp: new Date(now.getTime() - 1000 * 60 * 12).toISOString(),
      type: 'inquiry',
      title: 'New Design Brief Submitted',
      message: 'Consultation request from Sarah Jenkins (Incase Design Corp) received.',
      read: false,
      severity: 'medium',
    },
    {
      id: 'alt-2',
      timestamp: new Date(now.getTime() - 1000 * 60 * 45).toISOString(),
      type: 'security',
      title: 'Studio Desk Unlocked',
      message: 'Successful credential entry using operator passcode "seyon".',
      read: false,
      severity: 'low',
    },
    {
      id: 'alt-3',
      timestamp: new Date(now.getTime() - 1000 * 60 * 180).toISOString(),
      type: 'system',
      title: 'Media CDN Refresh complete',
      message: 'All portfolios assets synced successfully with optimal pre-containment frames.',
      read: true,
      severity: 'low',
    }
  );

  return {
    totalViews: 1420,
    uniqueVisitors: 894,
    bounceRate: 34.2,
    avgDuration: '4m 12s',
    dailyStats,
    visitorLogs,
    alerts
  };
}

export function loadAnalytics(): AnalyticsMetrics {
  const stored = localStorage.getItem('samstic_analytics_data');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Error parsing stored analytics', e);
    }
  }
  const fresh = getInitialAnalytics();
  saveAnalytics(fresh);
  return fresh;
}

export function saveAnalytics(data: AnalyticsMetrics) {
  localStorage.setItem('samstic_analytics_data', JSON.stringify(data));
  // Dispatch a global storage/update event for real-time dashboard listeners
  window.dispatchEvent(new CustomEvent('samstic_analytics_updated', { detail: data }));
}

// Track a raw pageview or navigation event
export function trackPageView(section: string) {
  const data = loadAnalytics();
  
  // Detect client properties
  const ua = navigator.userAgent;
  let browser = 'Chrome';
  if (ua.indexOf('Firefox') > -1) browser = 'Firefox';
  else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) browser = 'Safari';
  else if (ua.indexOf('Edg') > -1) browser = 'Edge';

  let os = 'Windows';
  if (ua.indexOf('Mac') > -1) os = 'macOS';
  else if (ua.indexOf('Linux') > -1) os = 'Linux';
  else if (ua.indexOf('iPhone') > -1 || ua.indexOf('iPad') > -1) os = 'iOS';
  else if (ua.indexOf('Android') > -1) os = 'Android';

  const width = window.innerWidth;
  const device = width < 640 ? 'Mobile' : width < 1024 ? 'Tablet' : 'Desktop';

  // Extract a location from timezone or locale as backup
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const location = tz ? tz.split('/')[1]?.replace('_', ' ') || 'Local Operator' : 'Local Operator';

  const newLog: VisitorLog = {
    id: `vis-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString(),
    browser,
    os,
    device,
    location,
    pageSection: section,
    referrer: document.referrer || 'Direct Entry',
    action: 'Viewed Section'
  };

  // Prepend log, limit to last 50 logs
  data.visitorLogs = [newLog, ...data.visitorLogs.slice(0, 49)];
  data.totalViews += 1;

  // Add to today's daily count
  const todayStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const todayStat = data.dailyStats.find(s => s.date === todayStr);
  if (todayStat) {
    todayStat.views += 1;
  } else {
    data.dailyStats.push({
      date: todayStr,
      views: 1,
      visitors: 1,
      inquiries: 0
    });
    // Limit daily history to 7 days
    if (data.dailyStats.length > 7) {
      data.dailyStats.shift();
    }
  }

  saveAnalytics(data);
}

// Track custom interactions like buttons or settings edits
export function trackInteraction(actionName: string, detail: string) {
  const data = loadAnalytics();
  
  const width = window.innerWidth;
  const device = width < 640 ? 'Mobile' : width < 1024 ? 'Tablet' : 'Desktop';
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const location = tz ? tz.split('/')[1]?.replace('_', ' ') || 'Local Operator' : 'Local Operator';

  const newLog: VisitorLog = {
    id: `vis-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString(),
    browser: 'Chrome',
    os: 'macOS',
    device,
    location,
    pageSection: 'Studio Desk',
    referrer: 'Control Panel',
    action: `${actionName}: ${detail}`
  };

  data.visitorLogs = [newLog, ...data.visitorLogs.slice(0, 49)];
  
  // Push a system alert for interactions that require tracking
  if (actionName.toLowerCase().includes('save') || actionName.toLowerCase().includes('change') || actionName.toLowerCase().includes('upload')) {
    const newAlert: AdminAlert = {
      id: `alt-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      type: 'interaction',
      title: actionName,
      message: detail,
      read: false,
      severity: 'low'
    };
    data.alerts = [newAlert, ...data.alerts];
  }

  saveAnalytics(data);
}

// Trigger formal alerts for critical operator actions (form briefs, security breaches)
export function triggerAdminAlert(type: 'inquiry' | 'security' | 'system', title: string, message: string, severity: 'low' | 'medium' | 'high' = 'low') {
  const data = loadAnalytics();
  
  const newAlert: AdminAlert = {
    id: `alt-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString(),
    type,
    title,
    message,
    read: false,
    severity
  };

  data.alerts = [newAlert, ...data.alerts];

  // If this is a business inquiry alert, register it under today's stats too
  if (type === 'inquiry') {
    const todayStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const todayStat = data.dailyStats.find(s => s.date === todayStr);
    if (todayStat) {
      todayStat.inquiries += 1;
    }
  }

  saveAnalytics(data);
}

// Generate an automated mock visitor event to test telemetry charts
export function simulateMockVisitor(): VisitorLog {
  const data = loadAnalytics();
  const now = new Date();

  const actionList = [
    { action: 'Viewed Portfolio', section: 'work' },
    { action: 'Triggered Quick Call', section: 'inquiry' },
    { action: 'Changed Design Theme', section: 'services' },
    { action: 'Read Core Biography', section: 'about' }
  ];
  const randomAct = actionList[Math.floor(Math.random() * actionList.length)];

  const newLog: VisitorLog = {
    id: `vis-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: now.toISOString(),
    browser: BROWSERS[Math.floor(Math.random() * BROWSERS.length)],
    os: OS_LIST[Math.floor(Math.random() * OS_LIST.length)],
    device: Math.random() > 0.65 ? (Math.random() > 0.5 ? 'Mobile' : 'Tablet') : 'Desktop',
    location: REGIONS[Math.floor(Math.random() * REGIONS.length)],
    pageSection: randomAct.section,
    referrer: REFERRERS[Math.floor(Math.random() * REFERRERS.length)],
    action: randomAct.action
  };

  data.visitorLogs = [newLog, ...data.visitorLogs.slice(0, 49)];
  data.totalViews += 1;

  // Add to today's count
  const todayStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const todayStat = data.dailyStats.find(s => s.date === todayStr);
  if (todayStat) {
    todayStat.views += 1;
    if (Math.random() > 0.5) todayStat.visitors += 1;
  }

  // Randomly generate low level interaction alert sometimes
  if (Math.random() > 0.6) {
    const actAlert: AdminAlert = {
      id: `alt-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: now.toISOString(),
      type: 'interaction',
      title: `Telemetry: ${newLog.action}`,
      message: `Visitor from ${newLog.location} using ${newLog.browser} (${newLog.os}) performed action on section "${newLog.pageSection}".`,
      read: false,
      severity: 'low'
    };
    data.alerts = [actAlert, ...data.alerts];
  }

  saveAnalytics(data);
  return newLog;
}
