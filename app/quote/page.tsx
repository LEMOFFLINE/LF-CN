'use client';

import { FormEvent, useState } from 'react';
import PageHero from '@/components/PageHero';

const initialForm = {
  company: '',
  name: '',
  phone: '',
  email: '',
  category: '',
  quantity: '',
  budget: '',
  delivery: '',
  scenario: '',
  requirements: '',
  needDesign: false,
  needSample: false
};

export default function QuotePage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const update = (key: keyof typeof form, value: string | boolean) =>
    setForm(current => ({ ...current, [key]: value }));

  async function submit(event: FormEvent) {
    event.preventDefault();
    setStatus('loading');
    setError('');
    const message = [
      `产品分类：${form.category}`,
      `预计数量：${form.quantity} 件`,
      `预算范围：${form.budget || '未填写'}`,
      `期望交期：${form.delivery || '未填写'}`,
      `使用场景：${form.scenario || '未填写'}`,
      `定制要求：${form.requirements || '未填写'}`,
      `需要设计：${form.needDesign ? '是' : '否'}`,
      `需要样衣：${form.needSample ? '是' : '否'}`
    ].join('\n');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          company: form.company,
          message
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || '提交失败');
      setStatus('success');
      setForm(initialForm);
    } catch (reason) {
      setStatus('error');
      setError(reason instanceof Error ? reason.message : '提交失败，请稍后重试');
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <PageHero
        label="Request a quote"
        title="获取企业定制方案与报价"
        description="填写岗位、数量和定制要求，我们将根据实际需求提供产品建议与报价参考。"
        image="/contact/hero.jpg"
        imageOpacity="opacity-30"
      >
        <div className="mt-8 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl bg-white/15 text-center">
          {['需求分析', '产品建议', '报价沟通'].map((item, index) => (
            <div key={item} className="bg-white/5 p-4"><strong className="block text-lg">{index + 1}</strong><span className="text-xs text-slate-300">{item}</span></div>
          ))}
        </div>
      </PageHero>

      <section className="container-shell py-10 sm:py-14">
        <div className="grid gap-7 lg:grid-cols-[0.65fr_1.35fr]">
          <aside className="surface-card self-start p-6 lg:sticky lg:top-28">
            <h2 className="text-xl font-black text-[#0b2344]">提交前可先准备</h2>
            <ol className="mt-6 space-y-5">
              {[
                ['01', '人员与岗位', '大致人数、岗位环境及男女比例'],
                ['02', '产品与预算', '期望品类和单件预算范围'],
                ['03', '定制内容', 'Logo、配色、面料及功能要求'],
                ['04', '交付时间', '样衣确认与批量交付节点']
              ].map(item => (
                <li key={item[0]} className="flex gap-4"><span className="font-black text-blue-600">{item[0]}</span><div><div className="font-bold text-slate-800">{item[1]}</div><p className="mt-1 text-sm leading-6 text-slate-500">{item[2]}</p></div></li>
              ))}
            </ol>
          </aside>

          <div className="surface-card p-6 sm:p-9">
            {status === 'success' ? (
              <div className="flex min-h-[580px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-600">✓</div>
                <h2 className="mt-5 text-2xl font-black text-[#0b2344]">询价需求已提交</h2>
                <p className="mt-3 max-w-md leading-7 text-slate-500">专业顾问会在工作时间内联系您，进一步确认产品、数量和交付要求。</p>
                <button type="button" onClick={() => setStatus('idle')} className="button-primary mt-7">继续提交询价</button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-8">
                <FormSection title="联系人信息" description="用于专业顾问与您确认需求">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="企业名称 *"><input required value={form.company} onChange={e => update('company', e.target.value)} className="form-input" placeholder="请输入企业名称" /></Field>
                    <Field label="联系人 *"><input required value={form.name} onChange={e => update('name', e.target.value)} className="form-input" placeholder="请输入联系人姓名" /></Field>
                    <Field label="手机号码 *"><input required type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} className="form-input" placeholder="请输入手机号码" /></Field>
                    <Field label="电子邮箱 *"><input required type="email" value={form.email} onChange={e => update('email', e.target.value)} className="form-input" placeholder="用于接收方案或报价" /></Field>
                  </div>
                </FormSection>

                <FormSection title="项目需求" description="信息越完整，建议越准确">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="产品分类 *"><select required value={form.category} onChange={e => update('category', e.target.value)} className="form-input"><option value="">请选择产品</option><option>POLO衫</option><option>T恤</option><option>工装</option><option>外套</option><option>防护服</option><option>其他</option></select></Field>
                    <Field label="预计数量 *"><input required min="1" type="number" value={form.quantity} onChange={e => update('quantity', e.target.value)} className="form-input" placeholder="例如：200" /></Field>
                    <Field label="预算范围"><select value={form.budget} onChange={e => update('budget', e.target.value)} className="form-input"><option value="">暂不确定</option><option>50元以内/件</option><option>50–100元/件</option><option>100–200元/件</option><option>200元以上/件</option></select></Field>
                    <Field label="期望交期"><input type="date" value={form.delivery} onChange={e => update('delivery', e.target.value)} className="form-input" /></Field>
                  </div>
                  <div className="mt-5 space-y-5">
                    <Field label="使用场景"><textarea rows={3} value={form.scenario} onChange={e => update('scenario', e.target.value)} className="form-input resize-none" placeholder="例如：车间作业、户外施工、商务接待" /></Field>
                    <Field label="定制要求"><textarea rows={4} value={form.requirements} onChange={e => update('requirements', e.target.value)} className="form-input resize-none" placeholder="例如：Logo刺绣、指定配色、面料功能、特殊尺码" /></Field>
                    <div className="flex flex-wrap gap-4">
                      <Check checked={form.needDesign} onChange={value => update('needDesign', value)} label="需要设计服务" />
                      <Check checked={form.needSample} onChange={value => update('needSample', value)} label="需要样衣确认" />
                    </div>
                  </div>
                </FormSection>

                {status === 'error' && <div className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">{error}</div>}
                <button type="submit" disabled={status === 'loading'} className="button-primary w-full disabled:opacity-50">{status === 'loading' ? '正在提交…' : '提交询价需求'}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function FormSection({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return <section><div className="mb-5 border-b border-slate-100 pb-4"><h2 className="text-xl font-black text-[#0b2344]">{title}</h2><p className="mt-1 text-sm text-slate-500">{description}</p></div>{children}</section>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-2 block text-sm font-bold text-slate-700">{label}</span>{children}</label>;
}

function Check({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
  return <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"><input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} className="h-4 w-4 accent-blue-600" />{label}</label>;
}
