interface TabBarOptions {
	label: string
	focus: boolean
	to: string
	onClick?: <T>(data?: T) => Promise<void> | void
}

type Category = string

interface TabbedContext {
	tabBar: Map<Category, TabBarOptions>
	currentTab: Category
	setCurrentTab: (key: Category) => void
}

export type { Category, TabBarOptions, TabbedContext }
