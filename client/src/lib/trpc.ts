/**
 * Mock tRPC stub for Demo mode.
 * All queries return mock data; mutations are no-ops.
 */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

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
      mutationFn: () => Promise.resolve(null),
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

// ── Mock data ────────────────────────────────────────────────────────────────

const MOCK_USER = { id: 1, name: "Demo User", email: "demo@tradeos.ai", role: "admin" };

const MOCK_STATS = {
  totalRevenue: 284650, revenueGrowth: 12.4,
  totalOrders: 1247, ordersGrowth: 8.2,
  activeCustomers: 389, customersGrowth: 5.7,
  pendingApprovals: 7, aiSuggestions: 12,
};

const MOCK_TREND = [
  { date: "05-13", revenue: 38200, orders: 142 },
  { date: "05-14", revenue: 41500, orders: 158 },
  { date: "05-15", revenue: 36800, orders: 134 },
  { date: "05-16", revenue: 44200, orders: 167 },
  { date: "05-17", revenue: 39600, orders: 149 },
  { date: "05-18", revenue: 47300, orders: 178 },
  { date: "05-19", revenue: 43100, orders: 162 },
];

const MOCK_PRODUCTS = {
  items: [
    { id: 1, sku: "WL-PRO-001", name: "无线蓝牙耳机 Pro", category: "电子产品", status: "active", costPrice: "45.00", amazonPrice: "89.99", shopifyPrice: "85.00", alibabaPrice: "52.00", amazonStock: 234, shopifyStock: 156, warehouseStock: 890, lowStockThreshold: 50, weight: "0.28", createdAt: new Date("2024-01-15") },
    { id: 2, sku: "SC-FOLD-002", name: "折叠硅胶收纳杯", category: "家居用品", status: "active", costPrice: "8.50", amazonPrice: "19.99", shopifyPrice: "18.00", alibabaPrice: "11.00", amazonStock: 45, shopifyStock: 78, warehouseStock: 320, lowStockThreshold: 50, weight: "0.12", createdAt: new Date("2024-02-08") },
    { id: 3, sku: "FT-BAND-003", name: "智能运动手环 V3", category: "运动健康", status: "active", costPrice: "22.00", amazonPrice: "49.99", shopifyPrice: "46.00", alibabaPrice: "28.00", amazonStock: 189, shopifyStock: 203, warehouseStock: 650, lowStockThreshold: 80, weight: "0.05", createdAt: new Date("2024-02-20") },
    { id: 4, sku: "KT-KNIFE-004", name: "不锈钢厨师刀套装", category: "厨房用品", status: "active", costPrice: "35.00", amazonPrice: "79.99", shopifyPrice: "75.00", alibabaPrice: "42.00", amazonStock: 12, shopifyStock: 34, warehouseStock: 180, lowStockThreshold: 30, weight: "1.20", createdAt: new Date("2024-03-05") },
    { id: 5, sku: "PH-CASE-005", name: "防摔手机保护壳", category: "手机配件", status: "active", costPrice: "5.20", amazonPrice: "14.99", shopifyPrice: "12.99", alibabaPrice: "7.50", amazonStock: 567, shopifyStock: 423, warehouseStock: 2100, lowStockThreshold: 100, weight: "0.08", createdAt: new Date("2024-03-18") },
    { id: 6, sku: "YG-MAT-006", name: "天然橡胶瑜伽垫", category: "运动健康", status: "active", costPrice: "18.00", amazonPrice: "39.99", shopifyPrice: "37.00", alibabaPrice: "22.00", amazonStock: 98, shopifyStock: 145, warehouseStock: 420, lowStockThreshold: 60, weight: "1.50", createdAt: new Date("2024-04-01") },
  ],
  total: 6,
};

const MOCK_CUSTOMERS = {
  items: [
    { id: 1, name: "张伟", email: "zhang.wei@example.com", phone: "+86 138 0013 8000", company: "上海科技有限公司", country: "中国", platform: "alibaba", tier: "vip", totalOrders: 45, totalSpend: "12580.00", notes: "长期合作客户，优先处理", createdAt: new Date("2023-06-15") },
    { id: 2, name: "John Smith", email: "john.smith@amazon.com", phone: "+1 555 0123", company: "Smith Trading LLC", country: "美国", platform: "amazon", tier: "regular", totalOrders: 23, totalSpend: "5430.00", notes: null, createdAt: new Date("2023-09-20") },
    { id: 3, name: "Maria Garcia", email: "m.garcia@shopify.es", phone: "+34 612 345 678", company: "Garcia Imports", country: "西班牙", platform: "shopify", tier: "regular", totalOrders: 18, totalSpend: "3280.00", notes: "偏好快递发货", createdAt: new Date("2023-11-05") },
    { id: 4, name: "Tanaka Hiroshi", email: "tanaka@jp-trade.co.jp", phone: "+81 90 1234 5678", company: "田中商事株式会社", country: "日本", platform: "direct", tier: "vip", totalOrders: 67, totalSpend: "28900.00", notes: "VIP客户，需专属客服", createdAt: new Date("2023-04-12") },
    { id: 5, name: "Emma Wilson", email: "emma.w@outlook.com", phone: "+44 7911 123456", company: null, country: "英国", platform: "shopify", tier: "new", totalOrders: 3, totalSpend: "420.00", notes: null, createdAt: new Date("2024-05-01") },
  ],
  total: 5,
};

const MOCK_ORDERS = {
  items: [
    { id: 1, orderNo: "ORD-2024-001247", customerId: 1, platform: "alibaba", status: "shipped", totalAmount: "1280.00", currency: "USD", itemCount: 3, trackingNo: "SF1234567890", createdAt: new Date("2024-05-18"), updatedAt: new Date("2024-05-19") },
    { id: 2, orderNo: "ORD-2024-001246", customerId: 2, platform: "amazon", status: "processing", totalAmount: "456.50", currency: "USD", itemCount: 2, trackingNo: null, createdAt: new Date("2024-05-18"), updatedAt: new Date("2024-05-18") },
    { id: 3, orderNo: "ORD-2024-001245", customerId: 4, platform: "direct", status: "confirmed", totalAmount: "3200.00", currency: "USD", itemCount: 8, trackingNo: null, createdAt: new Date("2024-05-17"), updatedAt: new Date("2024-05-17") },
    { id: 4, orderNo: "ORD-2024-001244", customerId: 3, platform: "shopify", status: "delivered", totalAmount: "189.99", currency: "EUR", itemCount: 1, trackingNo: "DHL987654321", createdAt: new Date("2024-05-15"), updatedAt: new Date("2024-05-17") },
    { id: 5, orderNo: "ORD-2024-001243", customerId: 5, platform: "shopify", status: "pending", totalAmount: "95.00", currency: "GBP", itemCount: 2, trackingNo: null, createdAt: new Date("2024-05-17"), updatedAt: new Date("2024-05-17") },
    { id: 6, orderNo: "ORD-2024-001242", customerId: 1, platform: "alibaba", status: "cancelled", totalAmount: "560.00", currency: "USD", itemCount: 4, trackingNo: null, createdAt: new Date("2024-05-14"), updatedAt: new Date("2024-05-15") },
  ],
  total: 6,
};

const MOCK_ADS = {
  items: [
    { id: 1, name: "无线耳机春季大促", platform: "amazon", status: "active", budget: "500.00", spent: "312.40", impressions: 48200, clicks: 1840, conversions: 156, roas: "4.2", startDate: new Date("2024-05-01"), endDate: new Date("2024-05-31") },
    { id: 2, name: "厨房套装品牌推广", platform: "shopify", status: "active", budget: "300.00", spent: "198.60", impressions: 32100, clicks: 980, conversions: 89, roas: "3.8", startDate: new Date("2024-05-10"), endDate: new Date("2024-06-10") },
    { id: 3, name: "运动健康产品系列", platform: "amazon", status: "paused", budget: "800.00", spent: "623.20", impressions: 89400, clicks: 3210, conversions: 287, roas: "5.1", startDate: new Date("2024-04-15"), endDate: new Date("2024-05-15") },
  ],
  total: 3,
};

const MOCK_INVENTORY = {
  items: [
    { id: 1, productId: 1, warehouseId: 1, sku: "WL-PRO-001", productName: "无线蓝牙耳机 Pro", warehouseName: "上海主仓", quantity: 890, reserved: 120, available: 770, updatedAt: new Date() },
    { id: 2, productId: 2, warehouseId: 1, sku: "SC-FOLD-002", productName: "折叠硅胶收纳杯", warehouseName: "上海主仓", quantity: 320, reserved: 45, available: 275, updatedAt: new Date() },
    { id: 3, productId: 3, warehouseId: 2, sku: "FT-BAND-003", productName: "智能运动手环 V3", warehouseName: "深圳FBA仓", quantity: 650, reserved: 200, available: 450, updatedAt: new Date() },
    { id: 4, productId: 4, warehouseId: 1, sku: "KT-KNIFE-004", productName: "不锈钢厨师刀套装", warehouseName: "上海主仓", quantity: 180, reserved: 30, available: 150, updatedAt: new Date() },
  ],
  total: 4,
};

const MOCK_WAREHOUSES = [
  { id: 1, name: "上海主仓", type: "owned", location: "上海市浦东新区", capacity: 5000 },
  { id: 2, name: "深圳FBA仓", type: "fba", location: "深圳市龙华区", capacity: 2000 },
  { id: 3, name: "广州三方仓", type: "3pl", location: "广州市番禺区", capacity: 3000 },
];

const MOCK_INQUIRIES = {
  items: [
    { id: 1, inquiryNo: "INQ-2024-0089", customerId: 1, customerName: "张伟", subject: "无线耳机批量采购询价", status: "quoting", platform: "alibaba", totalAmount: null, currency: "USD", createdAt: new Date("2024-05-16") },
    { id: 2, inquiryNo: "INQ-2024-0088", customerId: 4, customerName: "Tanaka Hiroshi", subject: "厨房刀具套装年度采购", status: "approved", platform: "direct", totalAmount: "15600.00", currency: "USD", createdAt: new Date("2024-05-14") },
    { id: 3, inquiryNo: "INQ-2024-0087", customerId: 2, customerName: "John Smith", subject: "运动手环Q3备货", status: "converted", platform: "amazon", totalAmount: "8900.00", currency: "USD", createdAt: new Date("2024-05-12") },
  ],
  total: 3,
};

const MOCK_AGENT_SUGGESTIONS = {
  items: [
    { id: 1, type: "restock", priority: "high", title: "库存预警：WL-PRO-001 亚马逊库存不足", content: "无线蓝牙耳机 Pro 亚马逊库存仅剩 12 件，按当前销售速度预计 3 天内售罄。建议立即补货 500 件。", status: "pending", relatedModule: "inventory", createdAt: new Date("2024-05-18T08:30:00") },
    { id: 2, type: "pricing", priority: "medium", title: "定价优化：SC-FOLD-002 价格竞争力下降", content: "折叠硅胶收纳杯在 Shopify 的竞品均价已降至 $15.99，当前售价 $18.00 高于市场均价 12.6%。建议调整至 $16.99。", status: "pending", relatedModule: "products", createdAt: new Date("2024-05-18T09:15:00") },
    { id: 3, type: "customer", priority: "low", title: "客户维护：Tanaka Hiroshi 60天未下单", content: "VIP客户田中商事株式会社已超过60天未有新订单，历史年均采购额 $28,900。建议主动联系并提供专属优惠。", status: "pending", relatedModule: "customers", createdAt: new Date("2024-05-17T14:00:00") },
    { id: 4, type: "ads", priority: "medium", title: "广告优化：运动健康系列 ROAS 超预期", content: "运动健康产品系列广告 ROAS 达 5.1，高于目标值 3.5。建议将预算从 $800 提升至 $1,200 以扩大曝光。", status: "pending", relatedModule: "ads", createdAt: new Date("2024-05-17T10:30:00") },
  ],
  total: 4,
};

const MOCK_APPROVALS = {
  items: [
    { id: 1, type: "quote", title: "报价审批：INQ-2024-0089 张伟批量采购", description: "无线耳机批量采购报价 $45,000，需要审批", status: "pending", requestedBy: "销售团队", amount: "45000.00", currency: "USD", createdAt: new Date("2024-05-18T10:00:00") },
    { id: 2, type: "discount", title: "折扣审批：Tanaka Hiroshi 年度合同折扣", description: "申请 15% 年度合同折扣，预计年采购额 $30,000", status: "pending", requestedBy: "客户经理", amount: null, currency: null, createdAt: new Date("2024-05-17T15:30:00") },
    { id: 3, type: "refund", title: "退款审批：ORD-2024-001242 取消订单退款", description: "客户申请取消订单退款 $560.00", status: "pending", requestedBy: "客服团队", amount: "560.00", currency: "USD", createdAt: new Date("2024-05-17T09:00:00") },
  ],
  total: 3,
};

const MOCK_AUDIT = {
  items: [
    { id: 1, action: "order.status.update", module: "orders", userId: 1, userName: "Demo User", description: "订单 ORD-2024-001247 状态更新为已发货", ipAddress: "192.168.1.1", createdAt: new Date("2024-05-18T14:30:00") },
    { id: 2, action: "product.price.update", module: "products", userId: 1, userName: "Demo User", description: "产品 WL-PRO-001 亚马逊售价从 $85.99 更新为 $89.99", ipAddress: "192.168.1.1", createdAt: new Date("2024-05-18T11:20:00") },
    { id: 3, action: "customer.create", module: "customers", userId: 1, userName: "Demo User", description: "新增客户 Emma Wilson", ipAddress: "192.168.1.2", createdAt: new Date("2024-05-18T09:45:00") },
    { id: 4, action: "approval.process", module: "approvals", userId: 1, userName: "Demo User", description: "审批通过：INQ-2024-0088 田中商事年度采购报价", ipAddress: "192.168.1.1", createdAt: new Date("2024-05-17T16:00:00") },
    { id: 5, action: "inventory.adjust", module: "inventory", userId: 1, userName: "Demo User", description: "库存调整：WL-PRO-001 上海主仓 +200 件", ipAddress: "192.168.1.1", createdAt: new Date("2024-05-17T10:00:00") },
  ],
  total: 5,
};

const MOCK_NOTIFICATIONS = {
  items: [
    { id: 1, type: "warning", title: "库存预警", content: "WL-PRO-001 亚马逊库存仅剩 12 件，请及时补货", isRead: false, relatedModule: "inventory", createdAt: new Date("2024-05-18T08:30:00") },
    { id: 2, type: "ai_suggestion", title: "AI 建议", content: "检测到 4 条新的 AI 优化建议，点击查看详情", isRead: false, relatedModule: "agent", createdAt: new Date("2024-05-18T09:00:00") },
    { id: 3, type: "approval", title: "待审批提醒", content: "有 3 条审批请求等待处理", isRead: false, relatedModule: "approvals", createdAt: new Date("2024-05-18T10:00:00") },
    { id: 4, type: "success", title: "订单已发货", content: "订单 ORD-2024-001247 已成功发货，快递单号 SF1234567890", isRead: true, relatedModule: "orders", createdAt: new Date("2024-05-18T14:30:00") },
    { id: 5, type: "info", title: "广告报告", content: "5月份广告投放报告已生成，总花费 $534.20，ROAS 4.5", isRead: true, relatedModule: "ads", createdAt: new Date("2024-05-17T18:00:00") },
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
    adjustments: { useQuery: makeQuery("inventory.adjustments", { items: [], total: 0 }) },
    adjust: { useMutation: makeMutation() },
  },
  inquiries: {
    list: { useQuery: makeQuery("inquiries.list", MOCK_INQUIRIES) },
    quotes: { useQuery: makeQuery("inquiries.quotes", { items: [], total: 0 }) },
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
