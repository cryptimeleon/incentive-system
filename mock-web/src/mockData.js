// Product IDs and prices (in cents) from DemoBootstrapData.
const products = {
  spread: { id: '4803216011183', title: 'Hazelnut Spread', price: 239 },
  crunchy: { id: '6254500644798', title: 'Crunchy Hazelnut Spread', price: 269 },
  greenTea: { id: '6834049853792', title: 'Green Tea', price: 289 },
  chai: { id: '6881125218822', title: 'Chai Tea', price: 279 },
  water: { id: '9933606420495', title: 'Bottled Water', price: 35 },
  shampoo: { id: '3383315467889', title: 'Shampoo', price: 459 },
  gum: { id: '4698150688146', title: 'Chewing Gum', price: 99 },
  cereal: { id: '2678866375181', title: 'Cereal', price: 599 },
  bears: { id: '5910439010530', title: 'Gummy Bears', price: 289 },
  bread: { id: '978020137962', title: 'Bread', price: 349 },
}

export const shoppingItems = Object.values(products)

// Illustrative values only. No cryptographic operations take place in the demo.
export const registrationCoupons = [
  {
    userInfo: 'Alex',
    userPublicKey: '(658301943289457, 184733906625138)',
    signature: 'XskCZ62XXi3i3E2vPyv5ijK8U8/FkvCs',
    storePublicKey: 'store-one-58c219b7',
  },
  {
    userInfo: 'Sam',
    userPublicKey: '(468739063271034, 729562291831578)',
    signature: 'Voxhf1wjaQ2K1xjMTMwtZngg5eAcgfhL',
    storePublicKey: 'store-two-fc100ac4',
  },
]

function basket(basketID, quantities, rewardItems = [], dsData = null) {
  const basketItems = Object.entries(quantities).map(([key, count]) => ({
    ...products[key], count,
  }))
  const value = basketItems.reduce((sum, item) => sum + item.price * item.count, 0)
  return { basketID, basketItems, value, rewardItems, dsData }
}

const doubleSpend = { userInfo: 'Sam', userSecretExponent: '301754826098173' }

export const storeOne = [
  basket('Basket 101', { bread: 1, spread: 2, water: 6 }, ['Coffee']),
  basket('Basket 102', { shampoo: 1, gum: 2 }),
  basket('Basket 103', { cereal: 1, greenTea: 2 }, ['Hazelnut Spread'], doubleSpend),
]

export const storeTwo = [
  basket('Basket 201', { crunchy: 1, bread: 2 }),
  basket('Basket 202', { bears: 3, water: 1 }, ['Hazelnut Spread'], doubleSpend),
  basket('Basket 203', { chai: 2, cereal: 1 }, ['VIP Silver Bonus', 'Coffee']),
]
