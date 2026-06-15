/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review } from "../types";

export const PRODUCTS: Product[] = [
  {
    id: "doppo-classic-dill",
    name: "Doppo Signature Crisp",
    tagline: "The original garlic dill, refined for modern tables",
    description: "Hand-selected baby crunch cucumbers fermented with fresh garden dill, organic garlic cloves, and our proprietary seasoned vinegar brine. Extra crispy, perfectly balanced, and endlessly satisfying.",
    category: "Classic",
    price: 8.99,
    rating: 4.9,
    reviewCount: 342,
    image: "https://images.unsplash.com/photo-1622484211148-716598e04141?q=80&w=600&auto=format&fit=crop",
    features: ["100% Organic Ingredients", "Gluten-Free & Vegan", "Zero Artificial Preservatives", "Cold-packed for ultimate crunch"],
    ingredients: ["Pickling cucumbers", "Purified water", "Organic distilled white vinegar", "Fresh dill weeds", "Organic garlic", "Sea salt", "Black peppercorns", "Mustard seed"],
    spiciness: 0,
    isBestSeller: true
  },
  {
    id: "doppo-crimson-heat",
    name: "Doppo Crimson Fire",
    tagline: "Fiery bird's eye chili and smoked crimson peppers",
    description: "Designed for thrill-seekers. We take our crisp signature cucumbers and infuse them with crushed red bird's eye chilis, smoked cayenne pods, and hot peppercorn hulls. It delivers a sustained, warm crimson intensity.",
    category: "Spicy",
    price: 9.99,
    rating: 4.8,
    reviewCount: 219,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=600&auto=format&fit=crop",
    features: ["Triple-hot spicy profile", "Smoked chili infusion", "Intense kick & dynamic crunch", "No artificial coloring"],
    ingredients: ["Premium cucumbers", "Vibrant red bird's eye chilis", "Apple cider vinegar", "Smoked red pepper hulls", "Garlic cloves", "Natural cane sugar", "Himalayan pink salt"],
    spiciness: 3,
    isBestSeller: true
  },
  {
    id: "doppo-ruby-sweet",
    name: "Doppo Ruby Sweet Relish",
    tagline: "Earthy organic beetroot spears & classic sweet honey brine",
    description: "An elegant, deeply sweet pickle crafted with farm-fresh crimson beetroots and baby cucumbers. A splash of natural regional honey and gentle warm spices creates a gorgeous ruby preserve perfect for charcuterie.",
    category: "Sweet",
    price: 9.49,
    rating: 4.7,
    reviewCount: 128,
    image: "https://images.unsplash.com/photo-1590157133179-19e49eb72c0c?q=80&w=600&auto=format&fit=crop",
    features: ["Vibrant natural ruby hue", "Sweetened with wildflower honey", "Perfect pairing for fine cheeses", "Earthy & crisp"],
    ingredients: ["Organic beetroot spears", "Miniature cucumbers", "Distilled white vinegar", "Wildflower honey", "Cinnamon bark", "Whole cloves", "Allspice", "Sea salt"],
    spiciness: 0
  },
  {
    id: "doppo-garlic-wildfire",
    name: "Doppo Bold Garlic Crunch",
    tagline: "Garlic, mustard seeds, and double-pickled dill sprigs",
    description: "For true garlic aficionados. Packed to the brim with double-roasted garlic cloves and heavy mustard seeds, this profile has a robust savoury body with a gentle black pepper warmth.",
    category: "Classic",
    price: 8.99,
    rating: 4.9,
    reviewCount: 184,
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&auto=format&fit=crop",
    features: ["Double garlic infusion", "Roasted aromatics", "Rich, umami-forward brine", "Excellent burger companion"],
    ingredients: ["Fresh cucumbers", "Roasted garlic cloves", "Crushed garlic purée", "Mustard seeds", "Dill seed oils", "Organic white vinegar", "Sea salt"],
    spiciness: 1
  },
  {
    id: "doppo-imperial-turmeric",
    name: "Doppo Golden Turmeric spears",
    tagline: "Imperial ginger, sliced turmeric, and bright celery seed",
    description: "A bright, health-forward brine bursting with aromatic fresh root turmeric, ginger julienne, celery seed, and fresh coriander greens. Earthy, medicinal notes aligned with premium tang.",
    category: "Specialty",
    price: 10.49,
    rating: 4.6,
    reviewCount: 94,
    image: "https://images.unsplash.com/photo-1589135794174-88481ff2306d?q=80&w=600&auto=format&fit=crop",
    features: ["Superfood turmeric root", "Anti-inflammatory spices", "Zesty, citrusy aroma", "Refreshing morning pickle"],
    ingredients: ["Crisp cucumbers", "Fresh turmeric root slice", "Julienned ginger root", "White wine vinegar", "Organic cane sugar", "Celery seeds", "Coriander", "Sea salt"],
    spiciness: 1
  },
  {
    id: "doppo-zesty-harvest",
    name: "Doppo Spicy Garden Harvest",
    tagline: "Pickled cauliflower, fresh baby carrots, and habaneros",
    description: "The ultimate pickled garden mix. We take whole baby carrots, florets of fresh cauliflower, green beans, and sweet pearls of onion, and soak them in a high-octane spicy pepper brine.",
    category: "Specialty",
    price: 10.99,
    rating: 4.8,
    reviewCount: 156,
    image: "https://images.unsplash.com/photo-1622484211148-716598e04141?q=80&w=600&auto=format&fit=crop",
    features: ["Mixed garden harvest", "Multi-texture sensory bite", "Intense habanero zest", "Vibrant colors on display"],
    ingredients: ["Cauliflower florets", "Baby carrots", "Green beans", "Pearl onions", "Sliced habanero peppers", "Cider vinegar", "Dill greens", "Bay leaf", "Mustard seeds", "Sea salt"],
    spiciness: 2,
    isBestSeller: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    userName: "Charlotte R.",
    rating: 5,
    date: "June 2, 2026",
    comment: "I have ordered Doppo Pickles three times now. The Crimson Fire series is unmatched! The crunch is incredibly fresh and is nothing like the soft commercial supermarket brands.",
    verifiedPurchase: true
  },
  {
    id: "rev-2",
    userName: "Marcus K.",
    rating: 5,
    date: "May 28, 2026",
    comment: "That bold garlic crisp has completely changed my backyard burger game. I actually drink the leftover brine too, it is packed with flavor!",
    verifiedPurchase: true
  },
  {
    id: "rev-3",
    userName: "Elena M.",
    rating: 4,
    date: "May 19, 2026",
    comment: "Deeply in love with the Doppo Ruby Sweet beets. Clean ingredients list, excellent sweet notes that do not overwhelm the earthy profile of the beets.",
    verifiedPurchase: true
  },
  {
    id: "rev-4",
    userName: "Tyler S.",
    rating: 5,
    date: "April 30, 2026",
    comment: "Best customer service and lightning-fast courier delivery. Product was packed in beautiful red signature paper sleeves with solid protective foam. 10/10.",
    verifiedPurchase: true
  }
];

export const SPECIAL_OFFERS = {
  discountCode: "DOPPORED",
  discountValue: 15, // 15% off
  thresholdFreeShipping: 40.00
};
