export interface Product {
  name: string;
  id: string;
}

export const PRODUCTS = {
  backpack: {
    name: 'Sauce Labs Backpack',
    id: 'sauce-labs-backpack',
  } satisfies Product,
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    id: 'sauce-labs-bike-light',
  } satisfies Product,
  boltTShirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    id: 'sauce-labs-bolt-t-shirt',
  } satisfies Product,
  fleeceJacket: {
    name: 'Sauce Labs Fleece Jacket',
    id: 'sauce-labs-fleece-jacket',
  } satisfies Product,
  onesie: {
    name: 'Sauce Labs Onesie',
    id: 'sauce-labs-onesie',
  } satisfies Product,
  redTShirt: {
    name: 'Test.allTheThings() T-Shirt (Red)',
    id: 'test.allthethings()-t-shirt-(red)',
  } satisfies Product,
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

export const ALL_PRODUCT_NAMES_AZ = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
] as const;

export const ALL_PRODUCT_PRICES_LOW_TO_HIGH = [
  '$7.99',
  '$9.99',
  '$15.99',
  '$15.99',
  '$29.99',
  '$49.99',
] as const;

export const CHECKOUT_MESSAGES = {
  orderConfirmation: 'Thank you for your order!',
  errorFirstNameRequired: 'First Name is required',
  errorLastNameRequired: 'Last Name is required',
  errorPostalCodeRequired: 'Postal Code is required',
} as const;
