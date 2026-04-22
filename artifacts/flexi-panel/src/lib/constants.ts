export const PLANS = [
  {
    id: 'free',
    name: 'Free',
    namebn: 'ফ্রি',
    priceMonthly: 0,
    priceLifetime: 0,
    pagesLimit: 1,
    features: ['1 Landing Page', 'Basic Templates', 'Subdomain Hosting'],
    featuresbn: ['১টি ল্যান্ডিং পেজ', 'বেসিক টেমপ্লেট', 'সাবডোমেইন হোস্টিং'],
  },
  {
    id: 'basic',
    name: 'Basic',
    namebn: 'বেসিক',
    priceMonthly: 999,
    priceLifetime: 9999,
    pagesLimit: 5,
    features: ['5 Landing Pages', 'Premium Templates', 'Custom Domain', 'Basic Analytics'],
    featuresbn: ['৫টি ল্যান্ডিং পেজ', 'প্রিমিয়াম টেমপ্লেট', 'কাস্টম ডোমেইন', 'বেসিক অ্যানালিটিক্স'],
  },
  {
    id: 'pro',
    name: 'Pro',
    namebn: 'প্রো',
    priceMonthly: 1999,
    priceLifetime: 19999,
    pagesLimit: 20,
    features: ['20 Landing Pages', 'All Templates', 'Custom Domain', 'Advanced Analytics', 'Priority Support'],
    featuresbn: ['২০টি ল্যান্ডিং পেজ', 'সকল টেমপ্লেট', 'কাস্টম ডোমেইন', 'অ্যাডভান্সড অ্যানালিটিক্স', 'প্রায়োরিটি সাপোর্ট'],
  },
  {
    id: 'business',
    name: 'Business',
    namebn: 'বিজনেস',
    priceMonthly: 4999,
    priceLifetime: 49999,
    pagesLimit: -1,
    features: ['Unlimited Pages', 'All Templates', 'Custom Domain', 'Advanced Analytics', 'Priority Support', 'API Access', 'White-label'],
    featuresbn: ['আনলিমিটেড পেজ', 'সকল টেমপ্লেট', 'কাস্টম ডোমেইন', 'অ্যাডভান্সড অ্যানালিটিক্স', 'প্রায়োরিটি সাপোর্ট', 'এপিআই এক্সেস', 'হোয়াইট-লেবেল'],
  },
];

export const PAYMENT_METHODS = [
  { id: 'bkash', name: 'bKash', namebn: 'বিকাশ', icon: '📱' },
  { id: 'nagad', name: 'Nagad', namebn: 'নগদ', icon: '📱' },
  { id: 'rocket', name: 'Rocket', namebn: 'রকেট', icon: '📱' },
  { id: 'card', name: 'Card', namebn: 'কার্ড', icon: '💳' },
];

export const THEME_CATEGORIES = [
  { id: 'all', name: 'All', namebn: 'সকল' },
  { id: 'ecommerce', name: 'E-commerce', namebn: 'ই-কমার্স' },
  { id: 'course', name: 'Course', namebn: 'কোর্স' },
  { id: 'service', name: 'Service', namebn: 'সার্ভিস' },
  { id: 'event', name: 'Event', namebn: 'ইভেন্ট' },
  { id: 'restaurant', name: 'Restaurant', namebn: 'রেস্টুরেন্ট' },
  { id: 'app', name: 'App', namebn: 'অ্যাপ' },
  { id: 'portfolio', name: 'Portfolio', namebn: 'পোর্টফোলিও' },
  { id: 'agency', name: 'Agency', namebn: 'এজেন্সি' },
];
