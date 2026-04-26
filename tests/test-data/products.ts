export interface Product {
  name: string;
  id: string;
}

export const PRODUCTS = {
  backpack: {
    name: 'Sauce Labs Backpack',
    id: 'sauce-labs-backpack',
  } as Product,
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    id: 'sauce-labs-bike-light',
  } as Product,
  boltTShirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    id: 'sauce-labs-bolt-t-shirt',
  } as Product,
} as const;

export const SORT_OPTIONS = {
  nameAscending: 'az',
  nameDescending: 'za',
  priceLowToHigh: 'lohi',
  priceHighToLow: 'hilo',
} as const;

export const CHECKOUT_INFO = {
  firstName: 'Test',
  lastName: 'Automation',
  postalCode: '12345',
} as const;
