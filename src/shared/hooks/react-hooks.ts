import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
	type RefCallback,
} from 'react'

export interface UseDisclosureOptions {
	onOpen?: () => void
	onClose?: () => void
}

export interface UseDisclosureHandlers {
	open: () => void
	close: () => void
	toggle: () => void
}


export function useSetState<T extends Record<string, unknown>>(
	initialState: ((params?: Partial<T>) => T) | T,
): [T, (patch: Partial<T> | ((current: T) => Partial<T>)) => void] {
	const [state, setState] = useState(initialState)
	const updateState = useCallback((patch: Partial<T> | ((current: T) => Partial<T>)) => {
		setState((current) => ({
			...current,
			...(typeof patch === 'function' ? patch(current) : patch),
		}))
	}, [])
	return [state, updateState]
}

export function useDebouncedValue<T>(value: T, delay: number): [T, () => void] {
	const [debounced, setDebounced] = useState(value)
	const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)

	const cancel = useCallback(() => {
		if (timeoutRef.current !== undefined) clearTimeout(timeoutRef.current)
	}, [])

	useEffect(() => {
		timeoutRef.current = setTimeout(() => setDebounced(value), delay)
		return cancel
	}, [cancel, delay, value])

	return [debounced, cancel]
}

export interface UseTimeoutOptions {
	autoInvoke?: boolean
}

export interface UseTimeoutReturn {
	start: () => void
	clear: () => void
}

export function useTimeout(callback: () => void, delay: number, options: UseTimeoutOptions = {}): UseTimeoutReturn {
	const callbackRef = useRef(callback)
	const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)
	callbackRef.current = callback

	const clear = useCallback(() => {
		if (timeoutRef.current !== undefined) {
			clearTimeout(timeoutRef.current)
			timeoutRef.current = undefined
		}
	}, [])
	const start = useCallback(() => {
		clear()
		timeoutRef.current = setTimeout(() => callbackRef.current(), delay)
	}, [clear, delay])

	useEffect(() => {
		if (options.autoInvoke) start()
		return clear
	}, [clear, options.autoInvoke, start])

	return { start, clear }
}

export interface FloatingWindowPosition {
	top?: number
	left?: number
	right?: number
	bottom?: number
}

export interface UseFloatingWindowOptions {
	initialPosition?: FloatingWindowPosition
	constrainToViewport?: boolean
	constrainOffset?: number
	dragHandleSelector?: string
	excludeDragHandleSelector?: string
}

export function useFloatingWindow({
	initialPosition = { top: 0, left: 0 },
	constrainToViewport = false,
	constrainOffset = 0,
	dragHandleSelector,
	excludeDragHandleSelector,
}: UseFloatingWindowOptions) {
	const [node, setNode] = useState<HTMLElement | null>(null)
	const [isDragging, setIsDragging] = useState(false)
	const [position, setPosition] = useState<FloatingWindowPosition>(initialPosition)
	const dragOffset = useRef({ x: 0, y: 0 })

	useLayoutEffect(() => {
		if (!node) return
		if (position.left !== undefined) node.style.left = `${position.left}px`
		if (position.top !== undefined) node.style.top = `${position.top}px`
		if (position.right !== undefined && position.left === undefined) node.style.right = `${position.right}px`
		if (position.bottom !== undefined && position.top === undefined) node.style.bottom = `${position.bottom}px`
	}, [node, position])

	useEffect(() => {
		if (!node) return
		const start = (event: MouseEvent) => {
			if (!(event.target instanceof Element)) return
			if (excludeDragHandleSelector && event.target.closest(excludeDragHandleSelector)) return
			if (dragHandleSelector && !event.target.closest(dragHandleSelector)) return
			const rect = node.getBoundingClientRect()
			dragOffset.current = { x: event.clientX - rect.left, y: event.clientY - rect.top }
			setPosition({ left: rect.left, top: rect.top })
			setIsDragging(true)
			event.preventDefault()
		}
		node.addEventListener('mousedown', start)
		return () => node.removeEventListener('mousedown', start)
	}, [dragHandleSelector, excludeDragHandleSelector, node])

	useEffect(() => {
		if (!isDragging || !node) return
		const move = (event: MouseEvent) => {
			let left = event.clientX - dragOffset.current.x
			let top = event.clientY - dragOffset.current.y
			if (constrainToViewport) {
				left = Math.min(Math.max(left, constrainOffset), window.innerWidth - node.offsetWidth - constrainOffset)
				top = Math.min(Math.max(top, constrainOffset), window.innerHeight - node.offsetHeight - constrainOffset)
			}
			setPosition({ left, top })
		}
		const stop = () => setIsDragging(false)
		window.addEventListener('mousemove', move)
		window.addEventListener('mouseup', stop)
		return () => {
			window.removeEventListener('mousemove', move)
			window.removeEventListener('mouseup', stop)
		}
	}, [constrainOffset, constrainToViewport, isDragging, node])

	const ref: RefCallback<HTMLElement> = useCallback((element) => setNode(element), [])
	return { ref, isDragging, position }
}
