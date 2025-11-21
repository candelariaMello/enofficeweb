export interface MenuItem {
  id: string
  label: string
  icon: string
  route: string
  requiresAuth?: boolean
  roles?: string[]
  children?: MenuItem[]
}

export interface MenuConfig {
  items: MenuItem[]
  showUserSection?: boolean
  showLogout?: boolean
}
