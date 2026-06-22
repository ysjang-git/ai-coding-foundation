/**
 * DhxForm — dhtmlx Form 래핑 컴포넌트
 *
 * 주의:
 * - fields 변경 시 폼 재생성 (JSON.stringify로 감지)
 * - form-level disable() 사용 금지 → 개별 필드 disabled 사용
 */
import { useRef, useEffect } from 'react';

interface DhxFormProps {
  fields: object[];
  values?: Record<string, unknown>;
  onChange?: (name: string, value: unknown) => void;
}

export default function DhxForm({ fields, values, onChange }: DhxFormProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<any>(null); // eslint-disable-line

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = '';
    let form: any; // eslint-disable-line
    try {
      const dhx = (window as any).dhx || require('dhx-suite'); // eslint-disable-line
      form = new dhx.Form(containerRef.current, { rows: fields });
      if (values) form.setValue(values);
      if (onChange) form.events.on('change', (name: string, value: unknown) => onChange(name, value));
      formRef.current = form;
    } catch (e) {
      console.warn('dhx-suite 필요', e);
    }
    return () => { if (form?.destructor) form.destructor(); formRef.current = null; };
  }, [JSON.stringify(fields)]);

  useEffect(() => {
    if (formRef.current && values) formRef.current.setValue(values);
  }, [values]);

  return <div ref={containerRef} />;
}
