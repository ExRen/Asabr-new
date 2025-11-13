export interface NavItem {
  label: string
  href: string
}

export interface ContactInfo {
  icon: React.ReactNode
  title: string
  value: string
  subtitle?: string
  color: string
}

export interface ServiceCard {
  icon: React.ReactNode
  title: string
  description: string
  color: string
  href: string
}

export interface NewsItem {
  id: number
  image: string
  title: string
  date: string
  category: string
  excerpt: string
}

export interface SocialFeed {
  platform: string
  icon: React.ReactNode
  color: string
  posts: string
  href: string
}

export interface Partner {
  name: string
  logo: string
  code: string
}