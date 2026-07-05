'use client';

import Image from 'next/image';
import { FormEvent, useState } from 'react';
import PageHero from '@/components/PageHero';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', company: '', inquiryType: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const update = (field: keyof typeof formData, value: string) =>
    setFormData(current => ({ ...current, [field]: value }));

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus('loading');
    setErrorMessage('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          company: formData.company,
          message: `咨询类型：${formData.inquiryType}\n需求说明：${formData.message}`
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || '提交失败');
      setStatus('success');
      setFormData({ name: '', phone: '', email: '', company: '', inquiryType: '', message: '' });
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : '网络错误，请稍后重试');
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <PageHero
        label="Contact us"
        title="让我们了解您的着装需求"
        description="提交基础信息后，专业顾问会根据岗位、数量、预算和交付时间与您进一步沟通。"
        image="/contact/hero.jpg"
        imageOpacity="opacity-30"
      />

      <section className="container-shell grid gap-7 py-10 sm:py-14 lg:grid-cols-[0.7fr_1.3fr]">
        <aside className="space-y-5">
          <div className="surface-card p-6">
            <h2 className="text-xl font-black text-[#0b2344]">联系前可以准备</h2>
            <dl className="mt-5 space-y-5 text-sm">
              <div><dt className="text-slate-400">人员情况</dt><dd className="mt-1 font-bold text-slate-800">人数、男女比例及尺码范围</dd></div>
              <div><dt className="text-slate-400">使用场景</dt><dd className="mt-1 font-bold text-slate-800">办公、生产、施工或活动等</dd></div>
              <div><dt className="text-slate-400">定制要求</dt><dd className="mt-1 font-bold text-slate-800">颜色、Logo、面料和功能需求</dd></div>
              <div><dt className="text-slate-400">项目计划</dt><dd className="mt-1 font-bold text-slate-800">预算范围与期望交付时间</dd></div>
            </dl>
          </div>
          <div className="surface-card p-6 text-center">
            <h2 className="text-xl font-black text-[#0b2344]">微信咨询</h2>
            <Image src="/contact/wx_QRcode.png" alt="领峰服装微信二维码" width={220} height={220} className="mx-auto mt-5 rounded-2xl border border-slate-200" />
            <p className="mt-4 text-sm text-slate-500">扫码添加顾问，沟通产品与样衣需求</p>
          </div>
        </aside>

        <div className="surface-card p-6 sm:p-9">
          {status === 'success' ? (
            <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-600">✓</div>
              <h2 className="mt-5 text-2xl font-black text-[#0b2344]">需求已提交</h2>
              <p className="mt-3 text-slate-500">我们会在工作时间内尽快与您联系。</p>
              <button type="button" onClick={() => setStatus('idle')} className="button-primary mt-7">继续提交需求</button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-black text-[#0b2344]">在线咨询</h2>
              <p className="mt-2 text-slate-500">带 * 为必填项，信息仅用于本次业务沟通。</p>
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="姓名 *"><input required value={formData.name} onChange={e => update('name', e.target.value)} placeholder="请输入联系人姓名" className="form-input" /></Field>
                  <Field label="手机号码 *"><input required type="tel" value={formData.phone} onChange={e => update('phone', e.target.value)} placeholder="请输入手机号码" className="form-input" /></Field>
                  <Field label="电子邮箱 *"><input required type="email" value={formData.email} onChange={e => update('email', e.target.value)} placeholder="用于接收方案或报价" className="form-input" /></Field>
                  <Field label="公司名称"><input value={formData.company} onChange={e => update('company', e.target.value)} placeholder="请输入公司名称" className="form-input" /></Field>
                </div>
                <Field label="咨询类型 *">
                  <select required value={formData.inquiryType} onChange={e => update('inquiryType', e.target.value)} className="form-input">
                    <option value="">请选择</option><option>产品选型</option><option>企业定制</option><option>样衣申请</option><option>批量采购</option><option>其他咨询</option>
                  </select>
                </Field>
                <Field label="需求说明 *">
                  <textarea required rows={5} value={formData.message} onChange={e => update('message', e.target.value)} placeholder="例如：岗位类型、预计数量、交付时间、预算范围等" className="form-input resize-none" />
                </Field>
                {status === 'error' && <div className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">{errorMessage}</div>}
                <button type="submit" disabled={status === 'loading'} className="button-primary w-full disabled:opacity-50">{status === 'loading' ? '正在提交…' : '提交咨询需求'}</button>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-2 block text-sm font-bold text-slate-700">{label}</span>{children}</label>;
}
