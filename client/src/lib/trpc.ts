/**
 * Mock tRPC stub for Demo mode.
 * All queries return mock data matching the real DB schema; mutations are no-ops.
 */
import { useQuery, useMutation } from "@tanstack/react-query";

function makeQuery(key: string, defaultData: any = null) {
  return (input?: any, opts?: any) =>
    useQuery({
      queryKey: [key, input],
      queryFn: () => Promise.resolve(defaultData),
      retry: false,
      ...opts,
    });
}

function makeMutation() {
  return (opts?: any) =>
    useMutation({
      mutationFn: (_vars?: any) => Promise.resolve(null),
      ...opts,
    });
}

function useUtils() {
  return new Proxy({}, {
    get(_: any, _prop: string) {
      return new Proxy({}, {
        get(_2: any, action: string) {
          if (action === "invalidate") return () => Promise.resolve();
          if (action === "setData") return () => {};
          return () => Promise.resolve();
        },
      });
    },
  });
}

// ── Mock data (fields match real DB schema exactly) ──────────────────────────

const MOCK_USER = { id: 1, name: "Demo User", email: "demo@tradeos.ai", role: "admin", tenantId: 1 };

// dashboard.stats: { gmv, orderCount, adRoi, adSpend }
const MOCK_STATS = {
  gmv: 284650,
  orderCount: 1247,
  adRoi: 4.52,
  adSpend: 63200,
};

// dashboard.trend: array of dashboardMetrics rows
const MOCK_TREND = [
  { id: 1, tenantId: 1, date: "2024-05-13", gmv: "38200.00", orderCount: 142, adRoi: "4.2000", adSpend: "9100.00", stockAlertCount: 2, pendingInquiries: 5, newCustomers: 3, createdAt: new Date("2024-05-13") },
  { id: 2, tenantId: 1, date: "2024-05-14", gmv: "41500.00", orderCount: 158, adRoi: "4.5000", adSpend: "9200.00", stockAlertCount: 1, pendingInquiries: 4, newCustomers: 5, createdAt: new Date("2024-05-14") },
  { id: 3, tenantId: 1, date: "2024-05-15", gmv: "36800.00", orderCount: 134, adRoi: "4.1000", adSpend: "8980.00", stockAlertCount: 3, pendingInquiries: 6, newCustomers: 2, createdAt: new Date("2024-05-15") },
  { id: 4, tenantId: 1, date: "2024-05-16", gmv: "44200.00", orderCount: 167, adRoi: "4.8000", adSpend: "9210.00", stockAlertCount: 1, pendingInquiries: 3, newCustomers: 7, createdAt: new Date("2024-05-16") },
  { id: 5, tenantId: 1, date: "2024-05-17", gmv: "39600.00", orderCount: 149, adRoi: "4.3000", adSpend: "9210.00", stockAlertCount: 2, pendingInquiries: 5, newCustomers: 4, createdAt: new Date("2024-05-17") },
  { id: 6, tenantId: 1, date: "2024-05-18", gmv: "47300.00", orderCount: 178, adRoi: "5.1000", adSpend: "9280.00", stockAlertCount: 0, pendingInquiries: 2, newCustomers: 8, createdAt: new Date("2024-05-18") },
  { id: 7, tenantId: 1, date: "2024-05-19", gmv: "43100.00", orderCount: 162, adRoi: "4.7000", adSpend: "9170.00", stockAlertCount: 1, pendingInquiries: 4, newCustomers: 6, createdAt: new Date("2024-05-19") },
];

const MOCK_PRODUCTS = {
  items: [
    { id: 1, tenantId: 1, sku: "WL-PRO-001", name: "无线蓝牙耳机 Pro", category: "电子产品", description: "高品质无线蓝牙耳机，支持主动降噪", imageUrl: null, status: "active", costPrice: "45.00", amazonPrice: "89.99", shopifyPrice: "85.00", alibabaPrice: "52.00", amazonStock: 234, shopifyStock: 156, warehouseStock: 890, lowStockThreshold: 50, weight: "0.28", dimensions: null, tags: null, createdAt: new Date("2024-01-15"), updatedAt: new Date("2024-05-18") },
    { id: 2, tenantId: 1, sku: "SC-FOLD-002", name: "折叠硅胶收纳杯", category: "家居用品", description: "便携折叠设计，食品级硅胶材质", imageUrl: null, status: "active", costPrice: "8.50", amazonPrice: "19.99", shopifyPrice: "18.00", alibabaPrice: "11.00", amazonStock: 45, shopifyStock: 78, warehouseStock: 320, lowStockThreshold: 50, weight: "0.12", dimensions: null, tags: null, createdAt: new Date("2024-02-08"), updatedAt: new Date("2024-05-18") },
    { id: 3, tenantId: 1, sku: "FT-BAND-003", name: "智能运动手环 V3", category: "运动健康", description: "24小时健康监测，支持多种运动模式", imageUrl: null, status: "active", costPrice: "22.00", amazonPrice: "49.99", shopifyPrice: "46.00", alibabaPrice: "28.00", amazonStock: 189, shopifyStock: 203, warehouseStock: 650, lowStockThreshold: 80, weight: "0.05", dimensions: null, tags: null, createdAt: new Date("2024-02-20"), updatedAt: new Date("2024-05-18") },
    { id: 4, tenantId: 1, sku: "KT-KNIFE-004", name: "不锈钢厨师刀套装", category: "厨房用品", description: "德国工艺不锈钢，专业厨师首选", imageUrl: null, status: "active", costPrice: "35.00", amazonPrice: "79.99", shopifyPrice: "75.00", alibabaPrice: "42.00", amazonStock: 12, shopifyStock: 34, warehouseStock: 180, lowStockThreshold: 30, weight: "1.20", dimensions: null, tags: null, createdAt: new Date("2024-03-05"), updatedAt: new Date("2024-05-18") },
    { id: 5, tenantId: 1, sku: "PH-CASE-005", name: "防摔手机保护壳", category: "手机配件", description: "军工级防摔材质，全方位保护", imageUrl: null, status: "active", costPrice: "5.20", amazonPrice: "14.99", shopifyPrice: "12.99", alibabaPrice: "7.50", amazonStock: 567, shopifyStock: 423, warehouseStock: 2100, lowStockThreshold: 100, weight: "0.08", dimensions: null, tags: null, createdAt: new Date("2024-03-18"), updatedAt: new Date("2024-05-18") },
    { id: 6, tenantId: 1, sku: "YG-MAT-006", name: "天然橡胶瑜伽垫", category: "运动健康", description: "天然橡胶材质，防滑耐磨", imageUrl: null, status: "active", costPrice: "18.00", amazonPrice: "39.99", shopifyPrice: "37.00", alibabaPrice: "22.00", amazonStock: 98, shopifyStock: 145, warehouseStock: 420, lowStockThreshold: 60, weight: "1.50", dimensions: null, tags: null, createdAt: new Date("2024-04-01"), updatedAt: new Date("2024-05-18") },
  ],
  total: 6,
};

const MOCK_CUSTOMERS = {
  items: [
    { id: 1, tenantId: 1, name: "张伟", email: "zhang.wei@example.com", phone: "+86 138 0013 8000", company: "上海科技有限公司", country: "中国", platform: "alibaba", tier: "vip", totalOrders: 45, totalSpend: "12580.00", notes: "长期合作客户，优先处理", createdAt: new Date("2023-06-15"), updatedAt: new Date("2024-05-18") },
    { id: 2, tenantId: 1, name: "John Smith", email: "john.smith@amazon.com", phone: "+1 555 0123", company: "Smith Trading LLC", country: "美国", platform: "amazon", tier: "regular", totalOrders: 23, totalSpend: "5430.00", notes: null, createdAt: new Date("2023-09-20"), updatedAt: new Date("2024-05-18") },
    { id: 3, tenantId: 1, name: "Maria Garcia", email: "m.garcia@shopify.es", phone: "+34 612 345 678", company: "Garcia Imports", country: "西班牙", platform: "shopify", tier: "regular", totalOrders: 18, totalSpend: "3280.00", notes: "偏好快递发货", createdAt: new Date("2023-11-05"), updatedAt: new Date("2024-05-18") },
    { id: 4, tenantId: 1, name: "Tanaka Hiroshi", email: "tanaka@jp-trade.co.jp", phone: "+81 90 1234 5678", company: "田中商事株式会社", country: "日本", platform: "direct", tier: "vip", totalOrders: 67, totalSpend: "28900.00", notes: "VIP客户，需专属客服", createdAt: new Date("2023-04-12"), updatedAt: new Date("2024-05-18") },
    { id: 5, tenantId: 1, name: "Emma Wilson", email: "emma.w@outlook.com", phone: "+44 7911 123456", company: null, country: "英国", platform: "shopify", tier: "new", totalOrders: 3, totalSpend: "420.00", notes: null, createdAt: new Date("2024-05-01"), updatedAt: new Date("2024-05-18") },
  ],
  total: 5,
};

const MOCK_ORDERS = {
  items: [
    { id: 1, tenantId: 1, orderNo: "ORD-2024-001247", customerId: 2, platform: "amazon", status: "shipped", totalAmount: "189.97", currency: "USD", itemCount: 2, shippingAddress: "123 Main St, New York, NY 10001", trackingNo: "SF1234567890", notes: null, inquiryId: null, createdAt: new Date("2024-05-18T08:30:00"), updatedAt: new Date("2024-05-18T14:30:00") },
    { id: 2, tenantId: 1, orderNo: "ORD-2024-001246", customerId: 4, platform: "direct", status: "processing", totalAmount: "2890.00", currency: "USD", itemCount: 5, shippingAddress: "1-1 Marunouchi, Chiyoda-ku, Tokyo", trackingNo: null, notes: "需要日文发票", inquiryId: 1, createdAt: new Date("2024-05-17T16:00:00"), updatedAt: new Date("2024-05-18T09:00:00") },
    { id: 3, tenantId: 1, orderNo: "ORD-2024-001245", customerId: 1, platform: "alibaba", status: "confirmed", totalAmount: "1580.00", currency: "USD", itemCount: 8, shippingAddress: "上海市浦东新区张江高科技园区", trackingNo: null, notes: null, inquiryId: 2, createdAt: new Date("2024-05-17T10:00:00"), updatedAt: new Date("2024-05-17T11:00:00") },
    { id: 4, tenantId: 1, orderNo: "ORD-2024-001244", customerId: 3, platform: "shopify", status: "delivered", totalAmount: "74.97", currency: "EUR", itemCount: 3, shippingAddress: "Calle Mayor 1, 28013 Madrid", trackingNo: "ES9876543210", notes: null, inquiryId: null, createdAt: new Date("2024-05-16T14:00:00"), updatedAt: new Date("2024-05-18T10:00:00") },
    { id: 5, tenantId: 1, orderNo: "ORD-2024-001243", customerId: 5, platform: "shopify", status: "pending", totalAmount: "39.99", currency: "GBP", itemCount: 1, shippingAddress: "10 Downing St, London SW1A 2AA", trackingNo: null, notes: null, inquiryId: null, createdAt: new Date("2024-05-18T15:00:00"), updatedAt: new Date("2024-05-18T15:00:00") },
  ],
  total: 5,
};

const MOCK_ADS = {
  items: [
    { id: 1, tenantId: 1, name: "无线耳机 - 亚马逊 SP 广告", platform: "amazon", status: "active", budget: "5000.00", spend: "3842.50", impressions: 284650, clicks: 8540, conversions: 427, revenue: "38250.00", roi: "9.9500", ctr: "0.0300", startDate: new Date("2024-05-01"), endDate: null, createdAt: new Date("2024-05-01"), updatedAt: new Date("2024-05-18") },
    { id: 2, tenantId: 1, name: "智能手环 - Google Shopping", platform: "google", status: "active", budget: "3000.00", spend: "2150.00", impressions: 156000, clicks: 4680, conversions: 234, revenue: "11700.00", roi: "5.4400", ctr: "0.0300", startDate: new Date("2024-05-01"), endDate: null, createdAt: new Date("2024-05-01"), updatedAt: new Date("2024-05-18") },
    { id: 3, tenantId: 1, name: "厨师刀套装 - Meta 广告", platform: "meta", status: "paused", budget: "2000.00", spend: "1890.00", impressions: 98000, clicks: 2940, conversions: 98, revenue: "7840.00", roi: "4.1500", ctr: "0.0300", startDate: new Date("2024-04-15"), endDate: null, createdAt: new Date("2024-04-15"), updatedAt: new Date("2024-05-15") },
    { id: 4, tenantId: 1, name: "瑜伽垫 - TikTok 广告", platform: "tiktok", status: "active", budget: "1500.00", spend: "890.00", impressions: 520000, clicks: 15600, conversions: 312, revenue: "12480.00", roi: "14.0200", ctr: "0.0300", startDate: new Date("2024-05-10"), endDate: null, createdAt: new Date("2024-05-10"), updatedAt: new Date("2024-05-18") },
  ],
  total: 4,
};

// inventory items: { inv, product, warehouse } nested structure from getInventory join
const MOCK_INVENTORY = {
  items: [
    { inv: { id: 1, tenantId: 1, productId: 1, warehouseId: 1, quantity: 890, reservedQty: 50, availableQty: 840, inboundQty: 200, lowStockThreshold: 50, isAlert: false, lastUpdated: new Date("2024-05-18") }, product: { id: 1, name: "无线蓝牙耳机 Pro", sku: "WL-PRO-001", imageUrl: null }, warehouse: { id: 1, name: "上海主仓" } },
    { inv: { id: 2, tenantId: 1, productId: 2, warehouseId: 1, quantity: 45, reservedQty: 10, availableQty: 35, inboundQty: 0, lowStockThreshold: 50, isAlert: true, lastUpdated: new Date("2024-05-18") }, product: { id: 2, name: "折叠硅胶收纳杯", sku: "SC-FOLD-002", imageUrl: null }, warehouse: { id: 1, name: "上海主仓" } },
    { inv: { id: 3, tenantId: 1, productId: 3, warehouseId: 2, quantity: 650, reservedQty: 80, availableQty: 570, inboundQty: 100, lowStockThreshold: 80, isAlert: false, lastUpdated: new Date("2024-05-18") }, product: { id: 3, name: "智能运动手环 V3", sku: "FT-BAND-003", imageUrl: null }, warehouse: { id: 2, name: "广州仓" } },
    { inv: { id: 4, tenantId: 1, productId: 4, warehouseId: 1, quantity: 12, reservedQty: 5, availableQty: 7, inboundQty: 0, lowStockThreshold: 30, isAlert: true, lastUpdated: new Date("2024-05-18") }, product: { id: 4, name: "不锈钢厨师刀套装", sku: "KT-KNIFE-004", imageUrl: null }, warehouse: { id: 1, name: "上海主仓" } },
    { inv: { id: 5, tenantId: 1, productId: 5, warehouseId: 3, quantity: 2100, reservedQty: 200, availableQty: 1900, inboundQty: 500, lowStockThreshold: 100, isAlert: false, lastUpdated: new Date("2024-05-18") }, product: { id: 5, name: "防摔手机保护壳", sku: "PH-CASE-005", imageUrl: null }, warehouse: { id: 3, name: "深圳保税仓" } },
    { inv: { id: 6, tenantId: 1, productId: 6, warehouseId: 2, quantity: 420, reservedQty: 30, availableQty: 390, inboundQty: 0, lowStockThreshold: 60, isAlert: false, lastUpdated: new Date("2024-05-18") }, product: { id: 6, name: "天然橡胶瑜伽垫", sku: "YG-MAT-006", imageUrl: null }, warehouse: { id: 2, name: "广州仓" } },
  ],
  total: 6,
};

const MOCK_WAREHOUSES = [
  { id: 1, tenantId: 1, name: "上海主仓", code: "SHA-01", location: "上海市浦东新区", country: "中国", type: "owned", status: "active", capacity: 10000, createdAt: new Date("2023-01-01") },
  { id: 2, tenantId: 1, name: "广州仓", code: "GZ-01", location: "广州市天河区", country: "中国", type: "3pl", status: "active", capacity: 5000, createdAt: new Date("2023-03-01") },
  { id: 3, tenantId: 1, name: "深圳保税仓", code: "SZ-BT-01", location: "深圳市前海自贸区", country: "中国", type: "bonded", status: "active", capacity: 8000, createdAt: new Date("2023-06-01") },
  { id: 4, tenantId: 1, name: "亚马逊 FBA (US)", code: "FBA-US-01", location: "Los Angeles, CA", country: "美国", type: "fba", status: "active", capacity: 3000, createdAt: new Date("2023-09-01") },
];

const MOCK_INQUIRIES = {
  items: [
    { id: 1, tenantId: 1, inquiryNo: "INQ-2024-0089", customerId: 4, customerName: "田中商事株式会社", customerEmail: "tanaka@jp-trade.co.jp", platform: "email", status: "negotiating", subject: "2024年Q3批量采购报价", content: "请提供无线耳机 Pro 和智能手环 V3 各500件的报价", productIds: "1,3", estimatedValue: "38500.00", assignedTo: 1, convertedOrderId: null, createdAt: new Date("2024-05-16T09:00:00"), updatedAt: new Date("2024-05-18T10:00:00") },
    { id: 2, tenantId: 1, inquiryNo: "INQ-2024-0088", customerId: 1, customerName: "上海科技有限公司", customerEmail: "zhang.wei@example.com", platform: "alibaba", status: "quoted", subject: "年度采购框架协议", content: "希望签订年度采购协议，涵盖全品类产品", productIds: "1,2,3,4,5,6", estimatedValue: "120000.00", assignedTo: 1, convertedOrderId: null, createdAt: new Date("2024-05-14T14:00:00"), updatedAt: new Date("2024-05-17T16:00:00") },
    { id: 3, tenantId: 1, inquiryNo: "INQ-2024-0087", customerId: 3, customerName: "Garcia Imports", customerEmail: "m.garcia@shopify.es", platform: "email", status: "new", subject: "瑜伽垫欧洲市场采购", content: "需要天然橡胶瑜伽垫200件，请提供欧洲认证证明", productIds: "6", estimatedValue: "8000.00", assignedTo: null, convertedOrderId: null, createdAt: new Date("2024-05-18T11:00:00"), updatedAt: new Date("2024-05-18T11:00:00") },
    { id: 4, tenantId: 1, inquiryNo: "INQ-2024-0086", customerId: 2, customerName: "Smith Trading LLC", customerEmail: "john.smith@amazon.com", platform: "website", status: "won", subject: "手机壳定制采购", content: "需要定制LOGO的手机保护壳1000件", productIds: "5", estimatedValue: "7500.00", assignedTo: 1, convertedOrderId: 1, createdAt: new Date("2024-05-10T08:00:00"), updatedAt: new Date("2024-05-16T15:00:00") },
  ],
  total: 4,
};

const MOCK_QUOTES = {
  items: [
    { id: 1, tenantId: 1, quoteNo: "QT-2024-0045", inquiryId: 1, customerId: 4, status: "sent", totalAmount: "36750.00", currency: "USD", validUntil: new Date("2024-06-16"), items: [{ productId: 1, name: "无线蓝牙耳机 Pro", qty: 500, unitPrice: "42.50", amount: "21250.00" }, { productId: 3, name: "智能运动手环 V3", qty: 500, unitPrice: "31.00", amount: "15500.00" }], notes: "含海运费，不含关税", createdBy: 1, createdAt: new Date("2024-05-17T10:00:00"), updatedAt: new Date("2024-05-17T10:00:00") },
    { id: 2, tenantId: 1, quoteNo: "QT-2024-0044", inquiryId: 2, customerId: 1, status: "pending_approval", totalAmount: "98500.00", currency: "USD", validUntil: new Date("2024-06-14"), items: [], notes: "年度框架协议报价，含5%折扣", createdBy: 1, createdAt: new Date("2024-05-15T09:00:00"), updatedAt: new Date("2024-05-17T16:00:00") },
  ],
  total: 2,
};

const MOCK_AGENT_SUGGESTIONS = {
  items: [
    { id: 1, tenantId: 1, type: "restock", title: "折叠硅胶收纳杯库存告急，建议立即补货", summary: "SC-FOLD-002 当前可用库存仅 35 件，低于安全库存阈值 50 件，按当前销速预计 3 天内断货。建议立即下单补货 500 件。", reasoning: "过去30天日均销量约 15 件，当前库存仅够维持约 2.3 天。补货周期通常为 7-10 天，存在断货风险。", confidence: "0.9200", impact: "high", status: "pending", relatedModule: "inventory", relatedId: 2, actionData: null, reviewedBy: null, reviewedAt: null, reviewNote: null, createdAt: new Date("2024-05-18T08:00:00"), expiresAt: new Date("2024-05-21T08:00:00") },
    { id: 2, tenantId: 1, type: "ad_optimize", title: "TikTok 瑜伽垫广告 ROI 高达 14x，建议追加预算", summary: "YG-MAT-006 的 TikTok 广告活动 ROI 达到 14.02x，远超平均水平。当前日预算 $50 已接近上限，建议将日预算提升至 $150。", reasoning: "过去7天数据显示该广告组 CTR 3.0%，转化率 2.0%，ROAS 14x。增加预算可线性放大收益。", confidence: "0.8500", impact: "high", status: "pending", relatedModule: "ads", relatedId: 4, actionData: null, reviewedBy: null, reviewedAt: null, reviewNote: null, createdAt: new Date("2024-05-18T09:00:00"), expiresAt: new Date("2024-05-25T09:00:00") },
    { id: 3, tenantId: 1, type: "pricing", title: "不锈钢厨师刀套装亚马逊定价偏低，建议调整", summary: "KT-KNIFE-004 当前亚马逊售价 $79.99，竞品均价 $92.50，存在 $12.51 的定价空间。建议调价至 $87.99 以提升利润率。", reasoning: "竞品分析显示同类产品均价 $92.50，本品评分 4.6 高于均值，具备溢价空间。调价后预计毛利率从 56% 提升至 62%。", confidence: "0.7800", impact: "medium", status: "pending", relatedModule: "products", relatedId: 4, actionData: null, reviewedBy: null, reviewedAt: null, reviewNote: null, createdAt: new Date("2024-05-18T10:00:00"), expiresAt: null },
    { id: 4, tenantId: 1, type: "quote", title: "田中商事报价有效期临近，建议跟进", summary: "INQ-2024-0089 报价 QT-2024-0045 将于 6月16日 到期，客户尚未确认。建议主动联系跟进，该订单预计金额 $36,750。", reasoning: "报价发出后已过 24 小时未收到回复，历史数据显示主动跟进可将成单率提升 35%。", confidence: "0.8000", impact: "medium", status: "pending", relatedModule: "inquiries", relatedId: 1, actionData: null, reviewedBy: null, reviewedAt: null, reviewNote: null, createdAt: new Date("2024-05-18T11:00:00"), expiresAt: null },
    { id: 5, tenantId: 1, type: "risk", title: "厨师刀套装库存预警：亚马逊库存仅剩 12 件", summary: "KT-KNIFE-004 亚马逊库存仅剩 12 件，低于安全库存阈值 30 件。如不及时补货，预计 5 天内将出现缺货，影响 Buy Box 排名。", reasoning: "亚马逊日均销量约 3 件，当前库存仅够维持约 4 天。FBA 补货周期 10-14 天，需立即处理。", confidence: "0.9500", impact: "high", status: "accepted", relatedModule: "inventory", relatedId: 4, actionData: null, reviewedBy: 1, reviewedAt: new Date("2024-05-17T16:00:00"), reviewNote: "已安排补货", createdAt: new Date("2024-05-17T08:00:00"), expiresAt: null },
    { id: 6, tenantId: 1, type: "opportunity", title: "发现新兴市场机会：东南亚瑜伽垫需求激增", summary: "TikTok 数据显示东南亚地区瑜伽垫搜索量环比增长 280%，建议开拓 Shopee/Lazada 渠道，预计可新增月销售额 $15,000+。", reasoning: "社媒监测数据显示 #yoga #yogamat 在 TH/MY/ID 的话题热度持续上升，竞争对手尚未布局，存在先发优势。", confidence: "0.7200", impact: "medium", status: "pending", relatedModule: "products", relatedId: 6, actionData: null, reviewedBy: null, reviewedAt: null, reviewNote: null, createdAt: new Date("2024-05-18T12:00:00"), expiresAt: null },
  ],
  total: 6,
};

const MOCK_APPROVALS = {
  items: [
    { id: 1, tenantId: 1, taskNo: "APV-2024-0031", type: "quote_approval", title: "年度采购框架协议报价审批", description: "上海科技有限公司年度采购框架协议，总金额 $98,500，需要管理层审批", status: "pending", priority: "high", requesterId: 2, assigneeId: 1, relatedModule: "inquiries", relatedId: 2, aiPreEvaluation: { risk: "low", recommendation: "approve", reason: "客户信誉良好，历史合作记录优秀" }, dueAt: new Date("2024-05-20T18:00:00"), createdAt: new Date("2024-05-17T16:00:00"), updatedAt: new Date("2024-05-17T16:00:00") },
    { id: 2, tenantId: 1, taskNo: "APV-2024-0030", type: "restock", title: "折叠硅胶收纳杯紧急补货申请", description: "SC-FOLD-002 库存告急，申请紧急补货 500 件，预计费用 $4,250", status: "pending", priority: "urgent", requesterId: 3, assigneeId: 1, relatedModule: "inventory", relatedId: 2, aiPreEvaluation: { risk: "low", recommendation: "approve", reason: "库存预警明确，补货必要性高" }, dueAt: new Date("2024-05-19T12:00:00"), createdAt: new Date("2024-05-18T08:30:00"), updatedAt: new Date("2024-05-18T08:30:00") },
    { id: 3, tenantId: 1, taskNo: "APV-2024-0029", type: "ad_budget", title: "TikTok 广告预算追加申请", description: "瑜伽垫 TikTok 广告 ROI 14x，申请将月预算从 $1,500 追加至 $4,500", status: "pending", priority: "normal", requesterId: 4, assigneeId: 1, relatedModule: "ads", relatedId: 4, aiPreEvaluation: { risk: "medium", recommendation: "approve", reason: "ROI 数据优秀，但需关注规模化后的效果衰减" }, dueAt: new Date("2024-05-22T18:00:00"), createdAt: new Date("2024-05-18T10:00:00"), updatedAt: new Date("2024-05-18T10:00:00") },
    { id: 4, tenantId: 1, taskNo: "APV-2024-0028", type: "price_change", title: "不锈钢厨师刀套装调价审批", description: "KT-KNIFE-004 亚马逊售价从 $79.99 调整至 $87.99，预计提升毛利率 6%", status: "approved", priority: "normal", requesterId: 2, assigneeId: 1, relatedModule: "products", relatedId: 4, aiPreEvaluation: { risk: "low", recommendation: "approve", reason: "定价仍低于竞品均价，调整合理" }, dueAt: null, createdAt: new Date("2024-05-16T14:00:00"), updatedAt: new Date("2024-05-17T09:00:00") },
    { id: 5, tenantId: 1, taskNo: "APV-2024-0027", type: "large_order", title: "田中商事大额订单确认", description: "ORD-2024-001246 订单金额 $2,890，超过单笔审批阈值 $2,000，需要审批确认", status: "approved", priority: "high", requesterId: 2, assigneeId: 1, relatedModule: "orders", relatedId: 2, aiPreEvaluation: { risk: "low", recommendation: "approve", reason: "VIP客户，历史付款记录良好" }, dueAt: null, createdAt: new Date("2024-05-17T16:30:00"), updatedAt: new Date("2024-05-18T09:00:00") },
  ],
  total: 5,
};

const MOCK_AUDIT = {
  items: [
    { id: 1, tenantId: 1, userId: 1, userName: "Demo User", module: "orders", action: "order.status.update", targetId: "1", targetName: "ORD-2024-001247", detail: { from: "processing", to: "shipped" }, ipAddress: "192.168.1.1", userAgent: null, createdAt: new Date("2024-05-18T14:30:00") },
    { id: 2, tenantId: 1, userId: 1, userName: "Demo User", module: "products", action: "product.price.update", targetId: "4", targetName: "KT-KNIFE-004", detail: { field: "amazonPrice", from: "79.99", to: "87.99" }, ipAddress: "192.168.1.1", userAgent: null, createdAt: new Date("2024-05-18T11:20:00") },
    { id: 3, tenantId: 1, userId: 1, userName: "Demo User", module: "customers", action: "customer.create", targetId: "5", targetName: "Emma Wilson", detail: null, ipAddress: "192.168.1.2", userAgent: null, createdAt: new Date("2024-05-18T09:45:00") },
    { id: 4, tenantId: 1, userId: 1, userName: "Demo User", module: "approvals", action: "approval.process", targetId: "4", targetName: "APV-2024-0028", detail: { action: "approved", note: "定价合理，批准调整" }, ipAddress: "192.168.1.1", userAgent: null, createdAt: new Date("2024-05-17T16:00:00") },
    { id: 5, tenantId: 1, userId: 1, userName: "Demo User", module: "inventory", action: "inventory.adjust", targetId: "1", targetName: "WL-PRO-001 - 上海主仓", detail: { type: "inbound", quantity: 200 }, ipAddress: "192.168.1.1", userAgent: null, createdAt: new Date("2024-05-17T10:00:00") },
  ],
  total: 5,
};

const MOCK_NOTIFICATIONS = {
  items: [
    { id: 1, tenantId: 1, userId: 1, type: "warning", title: "库存预警", content: "WL-PRO-001 亚马逊库存仅剩 12 件，请及时补货", isRead: false, relatedModule: "inventory", relatedId: 1, createdAt: new Date("2024-05-18T08:30:00") },
    { id: 2, tenantId: 1, userId: 1, type: "ai_suggestion", title: "AI 建议", content: "检测到 4 条新的 AI 优化建议，点击查看详情", isRead: false, relatedModule: "agent", relatedId: null, createdAt: new Date("2024-05-18T09:00:00") },
    { id: 3, tenantId: 1, userId: 1, type: "approval", title: "待审批提醒", content: "有 3 条审批请求等待处理", isRead: false, relatedModule: "approvals", relatedId: null, createdAt: new Date("2024-05-18T10:00:00") },
    { id: 4, tenantId: 1, userId: 1, type: "success", title: "订单已发货", content: "订单 ORD-2024-001247 已成功发货，快递单号 SF1234567890", isRead: true, relatedModule: "orders", relatedId: 1, createdAt: new Date("2024-05-18T14:30:00") },
    { id: 5, tenantId: 1, userId: 1, type: "info", title: "广告报告", content: "5月份广告投放报告已生成，总花费 $534.20，ROAS 4.5", isRead: true, relatedModule: "ads", relatedId: null, createdAt: new Date("2024-05-17T18:00:00") },
  ],
  total: 5,
};

// ── tRPC mock object ─────────────────────────────────────────────────────────
export const trpc = {
  useUtils,
  auth: {
    me: { useQuery: makeQuery("auth.me", MOCK_USER) },
    logout: { useMutation: makeMutation() },
  },
  dashboard: {
    stats: { useQuery: makeQuery("dashboard.stats", MOCK_STATS) },
    trend: { useQuery: makeQuery("dashboard.trend", MOCK_TREND) },
  },
  seed: { init: { useMutation: makeMutation() } },
  agent: {
    suggestions: { useQuery: makeQuery("agent.suggestions", MOCK_AGENT_SUGGESTIONS) },
    review: { useMutation: makeMutation() },
  },
  products: {
    list: { useQuery: makeQuery("products.list", MOCK_PRODUCTS) },
    getById: { useQuery: makeQuery("products.getById", null) },
    create: { useMutation: makeMutation() },
    update: { useMutation: makeMutation() },
  },
  customers: {
    list: { useQuery: makeQuery("customers.list", MOCK_CUSTOMERS) },
    create: { useMutation: makeMutation() },
    update: { useMutation: makeMutation() },
    getOrders: { useQuery: makeQuery("customers.getOrders", { items: [], total: 0 }) },
  },
  orders: {
    list: { useQuery: makeQuery("orders.list", MOCK_ORDERS) },
    getById: { useQuery: makeQuery("orders.getById", null) },
    updateStatus: { useMutation: makeMutation() },
    create: { useMutation: makeMutation() },
  },
  ads: {
    campaigns: { useQuery: makeQuery("ads.campaigns", MOCK_ADS) },
    groups: { useQuery: makeQuery("ads.groups", { items: [], total: 0 }) },
    create: { useMutation: makeMutation() },
    update: { useMutation: makeMutation() },
  },
  inventory: {
    list: { useQuery: makeQuery("inventory.list", MOCK_INVENTORY) },
    warehouses: { useQuery: makeQuery("inventory.warehouses", MOCK_WAREHOUSES) },
    adjustments: { useQuery: makeQuery("inventory.adjustments", []) },
    adjust: { useMutation: makeMutation() },
  },
  inquiries: {
    list: { useQuery: makeQuery("inquiries.list", MOCK_INQUIRIES) },
    quotes: { useQuery: makeQuery("inquiries.quotes", MOCK_QUOTES) },
    createQuote: { useMutation: makeMutation() },
    updateStatus: { useMutation: makeMutation() },
    updateQuote: { useMutation: makeMutation() },
  },
  approvals: {
    list: { useQuery: makeQuery("approvals.list", MOCK_APPROVALS) },
    getById: { useQuery: makeQuery("approvals.getById", null) },
    process: { useMutation: makeMutation() },
    pendingCount: { useQuery: makeQuery("approvals.pendingCount", { count: 3 }) },
  },
  audit: {
    list: { useQuery: makeQuery("audit.list", MOCK_AUDIT) },
  },
  notifications: {
    list: { useQuery: makeQuery("notifications.list", MOCK_NOTIFICATIONS) },
    unreadCount: { useQuery: makeQuery("notifications.unreadCount", { count: 3 }) },
    markRead: { useMutation: makeMutation() },
  },
};
