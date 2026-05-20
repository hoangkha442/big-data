import { useTransition } from '@react-spring/web'

export const getTransition = (items: any[]) => {
    let transitionItem = useTransition(items, {
        key: (item: any) => item.hostname,
        from: ({ x, y, width, height }) => ({ x, y, width, height, opacity: 0 }),
        enter: ({ x, y, width, height }) => ({ x, y: y, width, height, opacity: 1 }),
        update: ({ x, y, width, height }) => ({ x, y, width, height, opacity: 1 }),
        leave: { height: 0, opacity: 0 },
        config: { mass: 2, tension: 50, friction: 25 },
    })
    return transitionItem
}