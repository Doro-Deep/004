const categoryList = [
  {
    id: 1,
    name: '热销推荐',
    icon: '🔥'
  },
  {
    id: 2,
    name: '主食类',
    icon: '🍚'
  },
  {
    id: 3,
    name: '小吃类',
    icon: '🍟'
  },
  {
    id: 4,
    name: '饮品类',
    icon: '🥤'
  },
  {
    id: 5,
    name: '套餐类',
    icon: '🍱'
  }
]

const productList = [
  {
    id: 1,
    name: '台式卤肉饭',
    price: 15,
    originalPrice: 18,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20Taiwanese%20braised%20pork%20rice%20bowl%20with%20steamed%20rice%20and%20savory%20sauce&image_size=square',
    categoryId: 2,
    description: '精选五花肉，古法卤制，香而不腻',
    sales: 256,
    tags: ['hot'],
    stock: 100
  },
  {
    id: 2,
    name: '香辣鸡腿堡套餐',
    price: 22,
    originalPrice: 28,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crispy%20spicy%20chicken%20burger%20meal%20with%20fries%20and%20cola&image_size=square',
    categoryId: 5,
    description: '香辣鸡腿堡+薯条+可乐，超值套餐',
    sales: 189,
    tags: ['hot', 'discount'],
    stock: 80
  },
  {
    id: 3,
    name: '珍珠奶茶',
    price: 10,
    originalPrice: 12,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fresh%20bubble%20tea%20with%20tapioca%20pearls%20in%20plastic%20cup&image_size=square',
    categoryId: 4,
    description: '新鲜现做，Q弹珍珠，茶香浓郁',
    sales: 342,
    tags: ['hot'],
    stock: 200
  },
  {
    id: 4,
    name: '扬州炒饭',
    price: 12,
    originalPrice: 15,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=authentic%20Yangzhou%20fried%20rice%20with%20shrimp%20egg%20and%20vegetables&image_size=square',
    categoryId: 2,
    description: '粒粒分明，用料丰富，鲜香可口',
    sales: 167,
    tags: [],
    stock: 150
  },
  {
    id: 5,
    name: '炸薯条',
    price: 8,
    originalPrice: 10,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crispy%20golden%20french%20fries%20with%20ketchup&image_size=square',
    categoryId: 3,
    description: '金黄酥脆，现炸现卖',
    sales: 231,
    tags: ['new'],
    stock: 100
  },
  {
    id: 6,
    name: '可乐',
    price: 5,
    originalPrice: 6,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cold%20cola%20soda%20drink%20in%20can%20with%20ice&image_size=square',
    categoryId: 4,
    description: '冰爽可乐，畅饮无忧',
    sales: 456,
    tags: [],
    stock: 300
  },
  {
    id: 7,
    name: '宫保鸡丁盖饭',
    price: 16,
    originalPrice: 19,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Kung%20Pao%20chicken%20over%20steamed%20rice%20spicy%20delicious&image_size=square',
    categoryId: 2,
    description: '经典川菜，麻辣鲜香，下饭神器',
    sales: 198,
    tags: ['hot'],
    stock: 80
  },
  {
    id: 8,
    name: '脆皮炸鸡',
    price: 18,
    originalPrice: 22,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crispy%20fried%20chicken%20wings%20golden%20delicious&image_size=square',
    categoryId: 3,
    description: '外酥里嫩，香气四溢',
    sales: 276,
    tags: ['hot', 'new'],
    stock: 60
  },
  {
    id: 9,
    name: '柠檬茶',
    price: 8,
    originalPrice: 10,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fresh%20lemon%20tea%20with%20ice%20and%20mint%20refreshing&image_size=square',
    categoryId: 4,
    description: '新鲜柠檬，酸甜可口，消暑解渴',
    sales: 215,
    tags: ['new'],
    stock: 150
  },
  {
    id: 10,
    name: '商务套餐A',
    price: 28,
    originalPrice: 35,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20lunch%20set%20with%20steak%20vegetables%20soup&image_size=square',
    categoryId: 5,
    description: '牛排+蔬菜+例汤+米饭，营养均衡',
    sales: 89,
    tags: ['discount'],
    stock: 40
  },
  {
    id: 11,
    name: '麻婆豆腐盖饭',
    price: 14,
    originalPrice: 16,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mapo%20tofu%20over%20rice%20spicy%20sichuan%20cuisine&image_size=square',
    categoryId: 2,
    description: '麻辣鲜香，豆腐嫩滑，超级下饭',
    sales: 312,
    tags: ['hot'],
    stock: 100
  },
  {
    id: 12,
    name: '蛋挞',
    price: 6,
    originalPrice: 8,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=freshly%20baked%20Portuguese%20egg%20tarts%20golden%20crust&image_size=square',
    categoryId: 3,
    description: '葡式蛋挞，酥脆外皮，嫩滑内馅',
    sales: 178,
    tags: ['new'],
    stock: 50
  }
]

const bannerList = [
  {
    id: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=campus%20food%20delivery%20banner%20delicious%20meals%20promotion&image_size=landscape_16_9',
    link: ''
  },
  {
    id: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=special%20offer%20food%20banner%20discount%20promotion%20tasty&image_size=landscape_16_9',
    link: ''
  },
  {
    id: 3,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=healthy%20food%20banner%20fresh%20vegetables%20nutritious%20meals&image_size=landscape_16_9',
    link: ''
  }
]

const shopInfo = {
  name: '校园美食',
  logo: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=restaurant%20logo%20icon%20food%20delicious%20simple&image_size=square',
  phone: '13800138000',
  address: '学生餐厅一楼',
  businessHours: '10:00 - 22:00',
  deliveryFee: 2,
  minOrderAmount: 20,
  deliveryTime: '20-30分钟'
}

module.exports = {
  categoryList,
  productList,
  bannerList,
  shopInfo
}
