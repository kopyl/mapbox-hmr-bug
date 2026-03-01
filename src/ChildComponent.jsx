import { useEffect } from 'react'
export default function ChildComponent({ map }) {
    const items = []

    useEffect(() => {
      const source = map.getSource('my-source')
      console.log('source:', source)
    }, [map, items])

    return <p>Map is loaded</p>
  }