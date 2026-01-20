
export interface Product {
  id: number;
  name: string;
  category: 'Stitch' | 'Bijoux' | 'Coques' | 'Or' | 'Montres' | 'Bagues' | 'Boucles' | 'Bracelets' | 'Smartphones' | 'Vêtements';
  price: number;
  originalPrice: number;
  image: string;
  description: string;
}

export interface CheckoutFormData {
  nom: string;
  prenom: string;
  wilaya: string;
  quartier: string;
  telephone: string;
  codePostal: string;
  numeroPorte: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}
