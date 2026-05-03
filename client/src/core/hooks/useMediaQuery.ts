import { useEffect, useState } from "react"

const useMediaQuery = (query: string) => {
	const [matches, setMatches] = useState(false)

	useEffect(() => {
		const media = window.matchMedia(query)
		if (media.matches !== matches) {
			setMatches(media.matches)
		}
		// Use the modern addEventListener syntax
		const listener = (event: MediaQueryListEvent) => setMatches(event.matches)
		media.addEventListener("change", listener)

		return () => {
			// Use the modern removeEventListener syntax for cleanup
			media.removeEventListener("change", listener)
		}
	}, [query, matches])

	return matches
}

export default useMediaQuery
