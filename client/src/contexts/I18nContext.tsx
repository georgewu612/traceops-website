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

    // Product Page
    "product.title": "Powerful Tools for",
    "product.titleHighlight": "Modern Factories",
    "product.desc": "TraceOps provides a comprehensive suite of modules designed to digitize every step of your manufacturing and recycling process.",
    "product.pda": "Mobile PDA Application",
    "product.pdaDesc": "Ruggedized Android app for shop floor operators. Scan barcodes, QR codes, and RFID tags instantly.",
    "product.pdaPoints": ["Offline mode support", "Camera & laser scanner compatible", "User-friendly touch interface"],
    "product.hub": "Centralized Data Hub",
    "product.hubDesc": "A single source of truth for all your manufacturing data. Connects silos into one unified stream.",
    "product.hubPoints": ["Real-time synchronization", "RESTful API integration", "Secure cloud storage"],
    "product.qa": "Quality Assurance Suite",
    "product.qaDesc": "Digitize your QA processes. Enforce mandatory checks before goods can move to the next stage.",
    "product.qaPoints": ["Customizable inspection forms", "Photo evidence upload", "Auto-quarantine logic"],
    "product.label": "Labeling Engine",
    "product.labelDesc": "Design and print industrial labels directly from the platform. Support for ZPL and PDF formats.",
    "product.labelPoints": ["Dynamic QR generation", "Batch printing", "Custom templates"],
    "product.logistics": "Logistics Management",
    "product.logisticsDesc": "Track inbound and outbound shipments with precision. Verify contents against orders.",
    "product.logisticsPoints": ["ASN (Advance Shipping Notice)", "Packing list generation", "Carrier integration"],
    "product.analytics": "Analytics Dashboard",
    "product.analyticsDesc": "Gain insights into production efficiency, yield loss, and inventory turnover.",
    "product.analyticsPoints": ["Customizable widgets", "Export to Excel/CSV", "Scheduled reports"],
    "product.integration": "Seamless Integration",
    "product.ctaTitle": "See the platform in action",
    "product.ctaDesc": "Schedule a personalized demo to see how TraceOps can solve your specific traceability challenges.",

    // Solutions Page
    "solutions.title": "Industry-Specific",
    "solutions.titleHighlight": "Solutions",
    "solutions.desc": "We understand that every industry has unique traceability requirements. TraceOps is pre-configured to meet the standards of your sector.",
    "solutions.recycling": "Plastic Recycling & Regeneration",
    "solutions.recyclingSub": "From Bale to Pellet",
    "solutions.recyclingDesc": "Complete traceability for the circular economy. Track material origin, contamination levels, and yield loss through every stage of the recycling process.",
    "solutions.recyclingBenefits": ["PCR (Post-Consumer Recycled) Certification Support", "Contamination & Yield Loss Tracking", "Supplier Quality Grading", "Mass Balance Calculation"],
    "solutions.manufacturing": "General Manufacturing",
    "solutions.manufacturingSub": "Discrete & Process Manufacturing",
    "solutions.manufacturingDesc": "End-to-end visibility for assembly lines. Ensure every component is accounted for and every product meets quality standards before shipping.",
    "solutions.manufacturingBenefits": ["BOM (Bill of Materials) Consumption", "WIP (Work in Progress) Tracking", "OEE (Overall Equipment Effectiveness) Monitoring", "Digital Batch Records"],
    "solutions.logistics": "Warehousing & Logistics",
    "solutions.logisticsSub": "High-Velocity Inventory",
    "solutions.logisticsDesc": "Optimize your warehouse operations with real-time inventory tracking. Reduce picking errors and ensure FIFO compliance.",
    "solutions.logisticsBenefits": ["Location Management (Bin/Rack)", "FIFO/FEFO Enforcement", "Pick & Pack Verification", "Automated Shipping Documents"],
    "solutions.getSolution": "Get Solution",
    "solutions.otherTitle": "Don't see your industry?",
    "solutions.otherDesc": "TraceOps is highly configurable. Our team can adapt the platform to fit your specific workflow requirements.",
    "solutions.talkExpert": "Talk to an Expert",

    // Pricing Page
    "pricing.title": "Simple, Transparent",
    "pricing.titleHighlight": "Pricing",
    "pricing.desc": "Choose the plan that fits your scale. No hidden fees for implementation or support.",
    "pricing.starter": "Starter",
    "pricing.starterDesc": "For small facilities getting started with digital traceability.",
    "pricing.contactUs": "Contact Us",
    "pricing.starterFeatures": ["Up to 5 Users", "Basic Inventory Tracking", "Standard Reports", "Email Support", "1 Location"],
    "pricing.getQuote": "Get Quote",
    "pricing.pro": "Professional",
    "pricing.proDesc": "For growing manufacturers needing full compliance control.",
    "pricing.mostPopular": "Most Popular",
    "pricing.proFeatures": ["Up to 20 Users", "Advanced Traceability (Batch/Lot)", "QA Module & Inspections", "Label Printing Engine", "Priority Support", "Up to 3 Locations"],
    "pricing.enterprise": "Enterprise",
    "pricing.enterpriseDesc": "For large-scale operations requiring custom integration.",
    "pricing.custom": "Custom",
    "pricing.enterpriseFeatures": ["Unlimited Users", "Full API Access", "ERP Integration (SAP/Oracle)", "Dedicated Success Manager", "SLA Guarantees", "Unlimited Locations"],
    "pricing.contactSales": "Contact Sales",
    "pricing.faqTitle": "Frequently Asked Questions",
    "pricing.faq1q": "Do I need to buy specific hardware?",
    "pricing.faq1a": "TraceOps works on standard Android PDAs (Zebra, Honeywell) and smartphones. We can recommend hardware partners if needed.",
    "pricing.faq2q": "How long does implementation take?",
    "pricing.faq2a": "For the Starter plan, you can be up and running in less than a week. Professional implementations typically take 2-4 weeks depending on data migration needs.",
    "pricing.faq3q": "Is my data secure?",
    "pricing.faq3a": "Yes. We use bank-grade encryption for all data and host on secure AWS infrastructure with regular backups.",
    "pricing.faq4q": "Can I export my data?",
    "pricing.faq4a": "Absolutely. You own your data. You can export all records to CSV/Excel at any time via the reporting module.",

    // About Page
    "about.title": "Our Mission is",
    "about.titleHighlight": "Transparency",
    "about.desc": "We are building the digital infrastructure for the next generation of sustainable manufacturing.",
    "about.p1": "TraceOps was founded by a team of manufacturing engineers and software architects who were frustrated by the lack of modern tools for the factory floor.",
    "about.p2": "Traditional ERPs are too rigid and expensive, while spreadsheets are error-prone and unscalable. We saw a need for a middle ground: a flexible, cloud-native platform that puts the operator first.",
    "about.p3": "Today, TraceOps is trusted by facilities across the globe to track millions of units annually, ensuring quality, compliance, and efficiency.",
    "about.statsItems": "Items Tracked",
    "about.statsFacilities": "Facilities",
    "about.statsCountries": "Countries",
    "about.statsUptime": "Uptime",
    "about.valuesTitle": "Core Values",
    "about.val1Title": "Operator First",
    "about.val1Desc": "We design for the person on the floor holding the scanner, not just the executive in the boardroom.",
    "about.val2Title": "Data Integrity",
    "about.val2Desc": "We believe data should be immutable and transparent. No fudging numbers, no hidden edits.",
    "about.val3Title": "Continuous Improvement",
    "about.val3Desc": "Just like the factories we serve, we are constantly iterating and improving our platform.",
    "about.joinTitle": "Join the Team",
    "about.joinDesc": "We are always looking for talented engineers and industry experts to help us build the future of traceability.",
    "about.viewPositions": "View Open Positions",

    // Contact Page
    "contact.title": "Get in",
    "contact.titleHighlight": "Touch",
    "contact.desc": "Have questions about TraceOps? Ready to schedule a demo? Our team is here to help.",
    "contact.infoTitle": "Contact Information",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.hq": "Headquarters",
    "contact.supportTitle": "Support Hours",
    "contact.supportDays": "Monday - Friday",
    "contact.supportNote": "Existing customers with Enterprise plans have access to 24/7 emergency support via their dedicated portal.",
    "contact.formTitle": "Send us a Message",
    "contact.firstName": "First Name",
    "contact.lastName": "Last Name",
    "contact.workEmail": "Work Email",
    "contact.companyName": "Company Name",
    "contact.message": "Message",
    "contact.messagePlaceholder": "Tell us about your traceability needs...",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.success": "Message sent successfully! We'll be in touch shortly.",
    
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

    // Product Page
    "product.title": "赋能",
    "product.titleHighlight": "现代工厂",
    "product.desc": "TraceOps 提供全套模块化工具，旨在将制造与回收流程的每一步数字化。",
    "product.pda": "移动 PDA 应用",
    "product.pdaDesc": "专为车间操作员设计的加固型 Android 应用。即时扫描条码、二维码和 RFID 标签。",
    "product.pdaPoints": ["支持离线模式", "兼容摄像头与激光扫描头", "用户友好的触控界面"],
    "product.hub": "中央数据枢纽",
    "product.hubDesc": "制造数据的单一事实来源。将信息孤岛连接成统一的数据流。",
    "product.hubPoints": ["实时同步", "RESTful API 集成", "安全云存储"],
    "product.qa": "质量保证套件",
    "product.qaDesc": "数字化 QA 流程。在货物进入下一阶段前强制执行检查。",
    "product.qaPoints": ["可自定义检验表单", "拍照上传证据", "自动隔离逻辑"],
    "product.label": "标签引擎",
    "product.labelDesc": "直接从平台设计并打印工业标签。支持 ZPL 和 PDF 格式。",
    "product.labelPoints": ["动态二维码生成", "批量打印", "自定义模板"],
    "product.logistics": "物流管理",
    "product.logisticsDesc": "精准追踪入库和出库发货。根据订单核对内容物。",
    "product.logisticsPoints": ["ASN (预发货通知)", "装箱单生成", "承运商集成"],
    "product.analytics": "分析仪表盘",
    "product.analyticsDesc": "深入洞察生产效率、良率损耗和库存周转率。",
    "product.analyticsPoints": ["可自定义组件", "导出 Excel/CSV", "定时报告"],
    "product.integration": "无缝集成",
    "product.ctaTitle": "亲身体验平台",
    "product.ctaDesc": "预约个性化演示，了解 TraceOps 如何解决您特定的追溯挑战。",

    // Solutions Page
    "solutions.title": "行业特定",
    "solutions.titleHighlight": "解决方案",
    "solutions.desc": "我们深知每个行业都有独特的追溯要求。TraceOps 已针对您的行业标准进行了预配置。",
    "solutions.recycling": "塑料回收与再生",
    "solutions.recyclingSub": "从打包到颗粒",
    "solutions.recyclingDesc": "循环经济的全流程追溯。追踪回收过程中每个阶段的材料来源、污染水平和良率损耗。",
    "solutions.recyclingBenefits": ["PCR (消费后回收) 认证支持", "污染与良率损耗追踪", "供应商质量分级", "质量平衡计算"],
    "solutions.manufacturing": "通用制造",
    "solutions.manufacturingSub": "离散与流程制造",
    "solutions.manufacturingDesc": "装配线的端到端可视化。确保每个组件都有据可查，每个产品在发货前都符合质量标准。",
    "solutions.manufacturingBenefits": ["BOM (物料清单) 消耗", "WIP (在制品) 追踪", "OEE (设备综合效率) 监控", "数字化批记录"],
    "solutions.logistics": "仓储与物流",
    "solutions.logisticsSub": "高速库存流转",
    "solutions.logisticsDesc": "通过实时库存追踪优化仓库运营。减少拣货错误并确保 FIFO 合规。",
    "solutions.logisticsBenefits": ["库位管理 (货架/料箱)", "FIFO/FEFO 强制执行", "拣货与打包验证", "自动化发货单据"],
    "solutions.getSolution": "获取方案",
    "solutions.otherTitle": "没看到您的行业？",
    "solutions.otherDesc": "TraceOps 高度可配置。我们的团队可以调整平台以适应您特定的工作流程要求。",
    "solutions.talkExpert": "咨询专家",

    // Pricing Page
    "pricing.title": "简单、透明的",
    "pricing.titleHighlight": "价格",
    "pricing.desc": "选择适合您规模的计划。实施或支持均无隐藏费用。",
    "pricing.starter": "入门版",
    "pricing.starterDesc": "适合刚开始数字化追溯的小型工厂。",
    "pricing.contactUs": "联系我们",
    "pricing.starterFeatures": ["最多 5 个用户", "基础库存追踪", "标准报告", "邮件支持", "1 个地点"],
    "pricing.getQuote": "获取报价",
    "pricing.pro": "专业版",
    "pricing.proDesc": "适合需要全面合规控制的成长型制造商。",
    "pricing.mostPopular": "最受欢迎",
    "pricing.proFeatures": ["最多 20 个用户", "高级追溯 (批次/序列号)", "QA 模块与检验", "标签打印引擎", "优先支持", "最多 3 个地点"],
    "pricing.enterprise": "企业版",
    "pricing.enterpriseDesc": "适合需要定制集成的大规模运营。",
    "pricing.custom": "定制",
    "pricing.enterpriseFeatures": ["无限用户", "完整 API 访问", "ERP 集成 (SAP/Oracle)", "专属成功经理", "SLA 保证", "无限地点"],
    "pricing.contactSales": "联系销售",
    "pricing.faqTitle": "常见问题",
    "pricing.faq1q": "我需要购买特定硬件吗？",
    "pricing.faq1a": "TraceOps 适用于标准 Android PDA (Zebra, Honeywell) 和智能手机。如果需要，我们可以推荐硬件合作伙伴。",
    "pricing.faq2q": "实施需要多长时间？",
    "pricing.faq2a": "对于入门版，您可以在一周内上线运行。专业版实施通常需要 2-4 周，具体取决于数据迁移需求。",
    "pricing.faq3q": "我的数据安全吗？",
    "pricing.faq3a": "是的。我们对所有数据使用银行级加密，并托管在安全的 AWS 基础设施上，定期备份。",
    "pricing.faq4q": "我可以导出数据吗？",
    "pricing.faq4a": "当然。您拥有您的数据。您可以随时通过报告模块将所有记录导出为 CSV/Excel。",

    // About Page
    "about.title": "我们的使命是",
    "about.titleHighlight": "透明化",
    "about.desc": "我们正在为下一代可持续制造构建数字基础设施。",
    "about.p1": "TraceOps 由一群制造工程师和软件架构师创立，他们对车间缺乏现代化工具感到沮丧。",
    "about.p2": "传统 ERP 过于僵化且昂贵，而电子表格容易出错且无法扩展。我们看到了中间地带的需求：一个灵活、云原生且以操作员为先的平台。",
    "about.p3": "今天，TraceOps 受到全球各地工厂的信赖，每年追踪数百万个单元，确保质量、合规和效率。",
    "about.statsItems": "追踪物品",
    "about.statsFacilities": "服务工厂",
    "about.statsCountries": "覆盖国家",
    "about.statsUptime": "正常运行时间",
    "about.valuesTitle": "核心价值观",
    "about.val1Title": "操作员为先",
    "about.val1Desc": "我们的设计是为了车间里手持扫描枪的人，而不仅仅是会议室里的高管。",
    "about.val2Title": "数据完整性",
    "about.val2Desc": "我们相信数据应该是不可篡改和透明的。没有捏造数字，没有隐藏编辑。",
    "about.val3Title": "持续改进",
    "about.val3Desc": "就像我们服务的工厂一样，我们也在不断迭代和改进我们的平台。",
    "about.joinTitle": "加入团队",
    "about.joinDesc": "我们一直在寻找有才华的工程师和行业专家，帮助我们构建追溯的未来。",
    "about.viewPositions": "查看开放职位",

    // Contact Page
    "contact.title": "保持",
    "contact.titleHighlight": "联系",
    "contact.desc": "对 TraceOps 有疑问？准备预约演示？我们的团队随时为您提供帮助。",
    "contact.infoTitle": "联系信息",
    "contact.email": "电子邮件",
    "contact.phone": "电话",
    "contact.hq": "总部",
    "contact.supportTitle": "支持时间",
    "contact.supportDays": "周一至周五",
    "contact.supportNote": "拥有企业版计划的现有客户可以通过其专用门户获得 24/7 紧急支持。",
    "contact.formTitle": "发送消息",
    "contact.firstName": "名",
    "contact.lastName": "姓",
    "contact.workEmail": "工作邮箱",
    "contact.companyName": "公司名称",
    "contact.message": "消息",
    "contact.messagePlaceholder": "告诉我们您的追溯需求...",
    "contact.send": "发送消息",
    "contact.sending": "发送中...",
    "contact.success": "消息已发送！我们会尽快与您联系。",
    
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
