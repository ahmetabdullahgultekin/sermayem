// Performance monitoring and analytics utilities

interface LayoutShiftEntry extends PerformanceEntry {
    value: number;
    hadRecentInput: boolean;
}

interface FirstInputEntry extends PerformanceEntry {
    processingStart: number;
}

interface MetricsData {
    cls?: number;
    fcp?: number;
    lcp?: number;
    fid?: number;
    ttfb?: number;
    domContentLoaded?: number;
    loadComplete?: number;
}

interface AnalyticsPayload {
    metrics: MetricsData;
    timestamp: number;
    url: string;
    userAgent: string;
}

declare global {
    function gtag(...args: unknown[]): void;
}

export class PerformanceMonitor {
    private static instance: PerformanceMonitor;
    private metrics: Map<string, number> = new Map();

    static getInstance(): PerformanceMonitor {
        if (!PerformanceMonitor.instance) {
            PerformanceMonitor.instance = new PerformanceMonitor();
        }
        return PerformanceMonitor.instance;
    }

    // Core Web Vitals measurement
    measureCLS(): void {
        new PerformanceObserver((entryList) => {
            for (const entry of entryList.getEntries()) {
                if (entry.entryType === 'layout-shift') {
                    const layoutShift = entry as LayoutShiftEntry;
                    if (!layoutShift.hadRecentInput) {
                        this.metrics.set('cls', layoutShift.value);
                    }
                }
            }
        }).observe({type: 'layout-shift', buffered: true});
    }

    measureFCP(): void {
        new PerformanceObserver((entryList) => {
            for (const entry of entryList.getEntries()) {
                if (entry.name === 'first-contentful-paint') {
                    this.metrics.set('fcp', entry.startTime);
                }
            }
        }).observe({type: 'paint', buffered: true});
    }

    measureLCP(): void {
        new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries();
            const lastEntry = entries[entries.length - 1];
            this.metrics.set('lcp', lastEntry.startTime);
        }).observe({type: 'largest-contentful-paint', buffered: true});
    }

    measureFID(): void {
        new PerformanceObserver((entryList) => {
            for (const entry of entryList.getEntries()) {
                const firstInput = entry as FirstInputEntry;
                this.metrics.set('fid', firstInput.processingStart - entry.startTime);
            }
        }).observe({type: 'first-input', buffered: true});
    }

    // Page load performance
    measurePageLoad(): void {
        window.addEventListener('load', () => {
            const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;

            this.metrics.set('ttfb', navigation.responseStart - navigation.requestStart);
            this.metrics.set('domContentLoaded', navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart);
            this.metrics.set('loadComplete', navigation.loadEventEnd - navigation.loadEventStart);
        });
    }

    // Resource loading performance
    measureResourceLoading(): void {
        const resourceObserver = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (entry.entryType === 'resource') {
                    const resource = entry as PerformanceResourceTiming;
                    console.log(`Resource: ${resource.name}, Duration: ${resource.duration}ms`);
                }
            }
        });

        resourceObserver.observe({type: 'resource', buffered: true});
    }

    // Send metrics to analytics
    sendMetrics(): void {
        const metricsData: MetricsData = Object.fromEntries(this.metrics);

        // Send to Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', 'web_vitals', {
                cls: metricsData.cls,
                fcp: metricsData.fcp,
                lcp: metricsData.lcp,
                fid: metricsData.fid,
                ttfb: metricsData.ttfb
            });
        }

        // Send to custom analytics endpoint
        const payload: AnalyticsPayload = {
            metrics: metricsData,
            timestamp: Date.now(),
            url: window.location.href,
            userAgent: navigator.userAgent
        };

        fetch('/api/analytics/performance', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        }).catch(console.error);
    }

    // Initialize all measurements
    init(): void {
        this.measureCLS();
        this.measureFCP();
        this.measureLCP();
        this.measureFID();
        this.measurePageLoad();
        this.measureResourceLoading();

        // Send metrics after page load
        window.addEventListener('load', () => {
            setTimeout(() => this.sendMetrics(), 1000);
        });
    }
}

// SEO utilities
export class SEOUtils {
    static generateStructuredData(pageType: string, data: Record<string, unknown>) {
        const baseStructure = {
            '@context': 'https://schema.org',
            '@type': pageType,
            ...data
        };

        return baseStructure;
    }

    static generateBreadcrumbStructuredData(breadcrumbs: Array<{ name: string, url: string }>) {
        return {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbs.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.name,
                item: item.url
            }))
        };
    }

    static generateOrganizationStructuredData() {
        return {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Rolling Cat Software',
            url: 'https://rollingcatsoftware.com',
            logo: 'https://rollingcatsoftware.com/logo.png',
            description: 'Profesyonel yazılım çözümleri ve vardiya yönetimi uygulamaları',
            founder: {
                '@type': 'Person',
                name: 'Rolling Cat Software Team'
            },
            foundingDate: '2025',
            areaServed: 'Turkey',
            serviceType: 'Software Development'
        };
    }
}

// Initialize performance monitoring
export const initPerformanceMonitoring = () => {
    const monitor = PerformanceMonitor.getInstance();
    monitor.init();
};
