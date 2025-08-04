/**
 * Product entity for CRM and Firestore
 *
 * available: whether the product is available for sale
 * description: details about the coffee/product
 * imageUrl: URL of product image
 * name: product name
 * price: product price (number)
 * category: category name (e.g. Espresso)
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  available: boolean;
  createdAt: string;
  updatedAt: string;
}

