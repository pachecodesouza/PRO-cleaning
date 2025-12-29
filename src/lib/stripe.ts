import Stripe from 'stripe'
import { loadStripe } from '@stripe/stripe-js'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
})

export const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
)

// Subscription Plans
export const PLANS = {
  client: {
    name: 'Client Plan',
    price: 9.99,
    priceId: process.env.NEXT_PUBLIC_STRIPE_CLIENT_PRICE_ID!,
    features: [
      'Search professionals',
      'View contact information',
      'Rate and review',
      'Save favorites',
      'Edit profile',
    ],
  },
  professional: {
    name: 'Professional Plan',
    price: 19.99,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PROFESSIONAL_PRICE_ID!,
    features: [
      'Public profile',
      'Receive client contacts',
      'Receive reviews',
      'Edit services',
      'Priority listing',
    ],
  },
}
