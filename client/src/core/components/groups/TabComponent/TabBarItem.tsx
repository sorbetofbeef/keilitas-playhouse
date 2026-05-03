import { TextButton } from "../../buttons/Button"
import { LinkWrapper } from "../../buttons/LinkWraper"
import type { Category, TabBarOptions } from "./Tabbed.types"

export const TabBarItem = (props: {
	key: Category
	config: TabBarOptions
	currentTab: string
	onClick: (key: string) => void
}) => {
	const { onClick, key, currentTab, config } = props
	const { to, label } = config
	return (
		<li
			className={`flex-initial list-none p-2 rounded-t-2xl ${currentTab === key ? "text-primary" : "text-surface-text"} border-t-2 border-x-2 border-surface-text`}
		>
			<LinkWrapper link={to}>
				<TextButton
					onClick={() => onClick(key)}
					varient='transparent'
					shadow='flat'
					outline={false}
				>
					{label}
				</TextButton>
			</LinkWrapper>
		</li>
	)
}
