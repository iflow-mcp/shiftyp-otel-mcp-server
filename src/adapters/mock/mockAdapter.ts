import { BaseSearchAdapter, SearchAdapterOptions, AdapterCapabilities, FieldInfo, AnomalyConfig, AnomalyResult, ForecastConfig, ForecastResult, PatternConfig, PatternResult } from '../base/searchAdapter.js';
import { Query, SearchResponse, Sort } from '../../types/opensearch-types.js';
import { ServiceInfo } from '../../types.js';
import { logger } from '../../utils/logger.js';

/**
 * Mock adapter for testing without real OpenSearch connection
 */
export class MockAdapter extends BaseSearchAdapter {
  constructor() {
    super({
      baseURL: 'http://mock:9200',
      timeout: 30000,
      maxRetries: 3,
      retryDelay: 1000
    } as SearchAdapterOptions);
  }

  public async callRequest(method: string, url: string, data?: any, config?: any): Promise<any> {
    return { acknowledged: true };
  }

  public async checkConnection(): Promise<boolean> {
    return true;
  }

  public async getInfo(): Promise<any> {
    return {
      name: 'Mock',
      version: '1.0.0',
      cluster_name: 'mock-cluster'
    };
  }

  public async isHealthy(): Promise<boolean> {
    return true;
  }

  public async getVersion(): Promise<{ version: string; distribution: string }> {
    return { version: '1.0.0-mock', distribution: 'Mock' };
  }

  public getType(): string {
    return 'mock';
  }

  public async getIndices(): Promise<string[]> {
    return ['logs-*', 'metrics-*', 'traces-*'];
  }

  public async getMapping(index: string): Promise<any> {
    return {};
  }

  public async aggregate(index: string, query: any): Promise<any> {
    return {};
  }

  public async count(index: string, query?: any): Promise<number> {
    return 0;
  }

  public getCapabilities(): AdapterCapabilities {
    return {
      ml: {
        anomalyDetection: true,
        forecasting: true,
        patternAnalysis: true,
        clustering: false
      },
      search: {
        vectorSearch: false,
        fuzzySearch: false,
        semanticSearch: false
      },
      aggregations: {
        pipeline: true,
        matrix: false,
        percentiles: true
      }
    };
  }

  public supportsFeature(feature: string): boolean {
    return feature === 'ml_anomaly_detection' || feature === 'async_search';
  }

  public async queryLogs(query: unknown): Promise<unknown> {
    return { hits: { hits: [] } };
  }

  public async listLogFields(includeSourceDoc?: boolean): Promise<unknown[]> {
    return [
      { name: '@timestamp', type: 'date', searchable: true, aggregatable: true },
      { name: 'message', type: 'text', searchable: true, aggregatable: false },
      { name: 'service.name', type: 'keyword', searchable: true, aggregatable: true }
    ];
  }

  public async queryMetrics(query: unknown): Promise<unknown> {
    return { hits: { hits: [] } };
  }

  public async queryTraces(query: unknown): Promise<unknown> {
    return { hits: { hits: [] } };
  }

  public async query<T = unknown>(
    index: string,
    query: Query,
    options?: {
      size?: number;
      from?: number;
      sort?: Sort;
      aggregations?: Record<string, any>;
      _source?: boolean | string[];
    }
  ): Promise<SearchResponse<T>> {
    return {
      timed_out: false,
      _shards: { total: 1, successful: 1 },
      hits: { hits: [], total: { value: 0, relation: 'eq' } }
    } as SearchResponse<T>;
  }

  public async getFields(indexPattern: string, search?: string): Promise<FieldInfo[]> {
    return [
      { name: '@timestamp', type: 'date', searchable: true, aggregatable: true },
      { name: 'service.name', type: 'keyword', searchable: true, aggregatable: true },
      { name: 'span.id', type: 'keyword', searchable: true, aggregatable: true }
    ];
  }

  public async getServices(): Promise<ServiceInfo[]> {
    return [
      { name: 'mock-service', version: '1.0.0' }
    ];
  }

  public async detectAnomalies(
    index: string,
    config: AnomalyConfig,
    timeRange?: { from: string; to: string }
  ): Promise<AnomalyResult[]> {
    return [];
  }

  public async forecast(
    index: string,
    config: ForecastConfig,
    historicalData?: { from: string; to: string }
  ): Promise<ForecastResult[]> {
    return [];
  }

  public async analyzePatterns(
    index: string,
    config: PatternConfig,
    timeRange?: { from: string; to: string }
  ): Promise<PatternResult[]> {
    return [];
  }

  public async search(index: string, query: any): Promise<any> {
    return { hits: { hits: [] } };
  }
}