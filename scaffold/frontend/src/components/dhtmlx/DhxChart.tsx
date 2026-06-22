/**
 * DhxChart — dhtmlx Chart 래핑 컴포넌트
 *
 * 주의: scales (bottom/left) 필수!
 */
import { useRef, useEffect } from 'react';

interface DhxChartProps {
  type?: 'bar' | 'line' | 'pie' | 'area' | 'spline';
  data: Record<string, unknown>[];
  series: { value: string; text?: string; color?: string; fill?: string }[];
  scales?: { bottom?: object; left?: object };
  height?: string;
}

export default function DhxChart({ type = 'bar', data, series, scales, height = '300px' }: DhxChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    let chart: any; // eslint-disable-line
    try {
      const dhx = (window as any).dhx || require('dhx-suite'); // eslint-disable-line
      chart = new dhx.Chart(containerRef.current, {
        type, series,
        scales: scales || { bottom: { text: 'category' }, left: { maxTicks: 5 } },
      });
      chart.data.parse(data);
    } catch (e) {
      console.warn('dhx-suite 필요', e);
    }
    return () => { if (chart?.destructor) chart.destructor(); };
  }, [type, JSON.stringify(series), JSON.stringify(data)]);

  return <div ref={containerRef} style={{ width: '100%', height }} />;
}
