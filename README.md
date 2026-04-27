# 校园外卖点餐微信小程序（入门版）

一个专为计算机专业入门学习者设计的简易校园外卖点餐小程序，包含完整的核心功能实现，适合练手和学习。

## 📱 功能特性

### 核心功能
- **商家商品展示** - 分类浏览、商品列表、搜索筛选
- **购物车** - 商品添加删除、数量调整、价格计算
- **下单提交** - 地址填写、订单确认、价格明细
- **订单查看** - 订单列表、订单详情、状态跟踪

### 页面列表
1. **首页** - 轮播图、分类导航、商品展示
2. **商品详情** - 商品信息、数量选择、加入购物车
3. **购物车** - 商品管理、全选删除、结算入口
4. **订单确认** - 收货地址、商品清单、价格计算
5. **订单列表** - 订单分类查看、状态筛选
6. **订单详情** - 完整订单信息、操作按钮
7. **我的** - 用户信息、订单统计、功能菜单

## 📂 项目结构

```
├── app.js              # 小程序入口文件
├── app.json            # 小程序全局配置
├── app.wxss            # 全局样式文件
├── sitemap.json        # 站点地图配置
├── data/
│   └── mock-data.js    # 模拟数据（商家、商品、分类等）
├── utils/
│   └── util.js         # 工具函数
├── pages/
│   ├── index/          # 首页
│   ├── product-detail/ # 商品详情页
│   ├── cart/           # 购物车页
│   ├── order-checkout/ # 订单确认页
│   ├── order/          # 订单列表页
│   ├── order-detail/   # 订单详情页
│   └── my/             # 个人中心页
└── images/             # 图片资源目录（需自行添加）
```

## 🚀 快速开始

### 环境准备
1. 下载并安装 **微信开发者工具**：https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html
2. 注册微信小程序账号（或使用测试号）

### 运行步骤
1. 打开微信开发者工具
2. 选择「导入项目」，选择本项目目录
3. AppID 可使用「测试号」或自己的小程序 AppID
4. 点击「导入」即可运行

### TabBar图标配置
项目中使用了 TabBar 底部导航，需要配置图标文件。请按以下步骤操作：

1. 在项目根目录创建 `images/tabbar/` 文件夹
2. 准备 8 个图标文件（建议尺寸 81x81px）：
   - `home.png` - 首页图标（未选中）
   - `home-active.png` - 首页图标（选中）
   - `cart.png` - 购物车图标（未选中）
   - `cart-active.png` - 购物车图标（选中）
   - `order.png` - 订单图标（未选中）
   - `order-active.png` - 订单图标（选中）
   - `my.png` - 我的图标（未选中）
   - `my-active.png` - 我的图标（选中）

3. 或者，如果你不想使用图标，可以修改 `app.json` 中的 tabBar 配置，简化为纯文字样式。

## 📖 核心逻辑讲解

### 1. 全局状态管理 (app.js)

```javascript
// 全局数据存储
globalData: {
  cart: [],           // 购物车数据
  orders: [],         // 订单数据
  userInfo: null      // 用户信息
}

// 核心方法
addToCart(product, quantity)   // 添加商品到购物车
updateCartQuantity(id, count)  // 更新购物车数量
removeFromCart(id)              // 移除商品
createOrder(orderData)          // 创建订单
```

**数据持久化**：使用 `wx.getStorageSync` 和 `wx.setStorageSync` 将购物车和订单数据保存到本地存储，刷新页面不丢失。

### 2. 商品展示逻辑 (index/index.js)

```
页面结构：
├── 轮播图 (swiper)
├── 商家信息卡片
├── 左侧分类导航 (scroll-view)
└── 右侧商品列表 (scroll-view)
```

**交互逻辑**：
- 点击左侧分类 → 筛选右侧商品列表
- 点击商品卡片 → 跳转到商品详情页
- 点击「+」按钮 → 直接加入购物车

### 3. 购物车逻辑 (cart/cart.js)

```
核心功能：
├── 商品列表展示
├── 单选/全选功能
├── 数量加减调整
├── 实时价格计算
└── 删除选中商品
```

**价格计算**：
```javascript
calculateTotal() {
  let totalPrice = 0
  let totalCount = 0
  cartList.forEach(item => {
    if (selectedItems.includes(item.id)) {
      totalPrice += item.price * item.quantity
      totalCount += item.quantity
    }
  })
}
```

### 4. 订单流程逻辑

```
流程：购物车 → 订单确认 → 创建订单 → 订单列表
```

**订单状态流转**：
```
0: 待接单 → 1: 已接单 → 2: 配送中 → 3: 已完成
```

**订单数据结构**：
```javascript
order = {
  id: 'ORD' + 时间戳,      // 订单号
  items: [...],              // 商品列表
  address: {name, phone, address}, // 收货地址
  totalAmount: 0,            // 订单金额
  status: 0,                 // 订单状态
  statusText: '待接单',       // 状态文字
  createTime: '2026-04-27 10:30:00' // 创建时间
}
```

## 🎨 页面设计说明

### 颜色规范
- **主题色**：#ff6b00（橙色，代表食欲、活力）
- **背景色**：#f5f5f5（浅灰）
- **卡片色**：#ffffff（白色）
- **文字色**：#333333（主文字）、#666666（次要）、#999999（辅助）
- **价格色**：#ff6b00（橙色突出）

### 布局规范
- 采用 **Flex 布局**，适配不同屏幕
- 卡片圆角：16rpx
- 间距：20rpx
- 按钮圆角：50rpx（圆角矩形）

### 组件化设计思想
虽然这是入门版小程序，但也体现了组件化的思想：
- **公共样式**：`app.wxss` 中定义了 `.card`、`.btn-primary`、`.price` 等通用样式类
- **工具函数**：`utils/util.js` 封装了 Toast、Loading 等常用功能
- **数据分离**：`data/mock-data.js` 单独存放模拟数据，便于修改

## 💡 学习要点

### 1. 小程序基础
- 页面生命周期：`onLoad`、`onShow`、`onReady`
- 数据绑定：`{{}}` 插值、`setData` 更新
- 事件绑定：`bindtap`、`bindinput`
- 页面跳转：`wx.navigateTo`、`wx.switchTab`、`wx.redirectTo`

### 2. 状态管理
- 全局状态：`getApp().globalData`
- 本地存储：`wx.getStorageSync` / `wx.setStorageSync`
- 页面间传参：`onLoad(options)` + `url?key=value`

### 3. 逻辑思维
- 条件判断：商品库存检查、起送价校验
- 循环遍历：商品列表渲染
- 数组操作：购物车增删改查
- 表单验证：手机号格式、必填项检查

## 📝 扩展建议

这个入门版小程序可以进一步扩展：

### 功能扩展
1. **用户登录** - 接入微信登录 `wx.login`
2. **收货地址** - 使用 `wx.chooseAddress` 获取微信地址
3. **支付功能** - 接入微信支付（需要企业资质）
4. **搜索功能** - 商品搜索、历史记录
5. **商品收藏** - 收藏喜欢的商品
6. **评价功能** - 订单完成后可以评价

### 技术优化
1. **使用云开发** - 接入微信云开发，实现真正的后端
2. **组件化** - 将商品卡片、订单卡片封装为自定义组件
3. **状态管理** - 使用 `mobx-miniprogram` 或 `redux`
4. **性能优化** - 使用 `wx.createIntersectionObserver` 实现懒加载

## 📞 联系方式

如有问题或建议，欢迎交流学习！

---

**适合人群**：计算机专业学生、前端入门学习者、小程序开发新手

**学习目标**：理解小程序开发流程、掌握数据绑定、学会状态管理、了解电商业务逻辑

**难度等级**：⭐⭐ 入门级（适合有一定 JavaScript 基础的学习者）
