import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'zh';

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const translations = {
  en: {
    // Nav
    "nav.product": "Product",
    "nav.solutions": "Solutions",
    "nav.pricing": "Pricing",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.login": "Login",
    "nav.bookDemo": "Book a Demo",
    
    // Hero
    "hero.tag": "v2.0 Now Available",
    "hero.title": "End-to-End Traceability for Manufacturing",
    "hero.desc": "TraceOps is the industrial-grade platform for full lifecycle tracking, quality assurance, and compliance in manufacturing and recycling sectors.",
    "hero.viewProduct": "View Product",
    "hero.iso": "ISO 9001 Compliant",
    "hero.sync": "Real-time Sync",
    
    // Core Value
    "value.title": "From Chaos to Clarity",
    "value.desc": "Eliminate blind spots in your supply chain. TraceOps transforms fragmented data into actionable intelligence.",
    "value.scan": "Scan to Track",
    "value.scanDesc": "Instant data capture at every checkpoint via industrial PDA or mobile app.",
    "value.batch": "Batch Traceability",
    "value.batchDesc": "Full genealogy from raw material to finished goods with granular batch control.",
    "value.qa": "QA Control",
    "value.qaDesc": "Enforce quality gates. Automatically freeze non-conforming batches.",
    "value.accountability": "Accountability",
    "value.accountabilityDesc": "Digital audit trails for every action. Know who, when, and where.",

    // Product Highlights
    "highlights.title": "Built for the Factory Floor",
    "highlights.desc": "A comprehensive suite of tools designed for operators, managers, and auditors.",
    "highlights.pda": "PDA Scanning & Logistics",
    "highlights.pdaDesc": "Seamlessly handle receiving, shipping, and internal transfers with high-speed barcode/QR scanning.",
    "highlights.trace": "Production Traceability",
    "highlights.traceDesc": "Map input materials to output products. Track consumption, yield, and waste in real-time.",
    "highlights.qa": "QA & Release Management",
    "highlights.qaDesc": "Digital inspection forms with mandatory evidence upload. Auto-block failed batches from shipping.",
    "highlights.analytics": "Real-time Analytics",
    "highlights.analyticsDesc": "Live dashboards for inventory levels, production efficiency, and quality metrics.",
    
    // Footer
    "footer.desc": "End-to-end traceability platform for modern manufacturing and recycling industries.",
    "footer.product": "Product",
    "footer.company": "Company",
    "footer.connect": "Connect",
    "footer.rights": "TraceOps Platform. All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
  },
  zh: {
    // Nav
    "nav.product": "产品",
    "nav.solutions": "解决方案",
    "nav.pricing": "价格",
    "nav.about": "关于我们",
    "nav.contact": "联系我们",
    "nav.login": "登录",
    "nav.bookDemo": "预约演示",
    
    // Hero
    "hero.tag": "v2.0 现已发布",
    "hero.title": "面向制造业的全流程可追溯平台",
    "hero.desc": "TraceOps 是一套工业级管理平台，专为制造与回收行业设计，提供全生命周期追踪、质量保证和合规管理。",
    "hero.viewProduct": "查看产品",
    "hero.iso": "符合 ISO 9001",
    "hero.sync": "实时同步",
    
    // Core Value
    "value.title": "从混乱到清晰",
    "value.desc": "消除供应链盲点。TraceOps 将碎片化数据转化为可执行的智能决策。",
    "value.scan": "扫码即记录",
    "value.scanDesc": "通过工业 PDA 或手机 App，在每个关键节点实现即时数据采集。",
    "value.batch": "批次可追溯",
    "value.batchDesc": "从原材料到成品的全谱系追踪，实现精细化的批次控制。",
    "value.qa": "QA 状态可控",
    "value.qaDesc": "强制执行质量关卡。自动冻结不合格批次，防止流出。",
    "value.accountability": "执行责任到人",
    "value.accountabilityDesc": "所有操作均有数字审计记录。明确谁、何时、何地做了什么。",

    // Product Highlights
    "highlights.title": "专为车间现场打造",
    "highlights.desc": "为操作员、管理者和审计员设计的一整套综合工具。",
    "highlights.pda": "PDA 扫码与物流",
    "highlights.pdaDesc": "通过高速条码/二维码扫描，无缝处理收货、发货和内部流转。",
    "highlights.trace": "生产全流程追溯",
    "highlights.traceDesc": "建立投入物料与产出产品的对应关系。实时追踪消耗、产出率和损耗。",
    "highlights.qa": "QA 与放行管理",
    "highlights.qaDesc": "数字化检验表单，强制上传证据。自动拦截不合格批次发货。",
    "highlights.analytics": "实时数据分析",
    "highlights.analyticsDesc": "实时仪表盘展示库存水平、生产效率和质量指标。",
    
    // Footer
    "footer.desc": "面向现代制造与回收行业的全流程可追溯管理平台。",
    "footer.product": "产品",
    "footer.company": "公司",
    "footer.connect": "联系方式",
    "footer.rights": "TraceOps Platform. 保留所有权利。",
    "footer.privacy": "隐私政策",
    "footer.terms": "服务条款",
  }
};

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    // @ts-ignore
    return translations[language][key] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within a I18nProvider');
  }
  return context;
}
