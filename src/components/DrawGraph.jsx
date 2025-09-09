import { DefaultDrawGraphProps } from '../constants/DefaultDrawGraphProps'
import { useEffect, useRef } from 'react'

const DrawGraph = ( DrawGraphProps ) => {
    const canvasRef = useRef(null)
    const { height, width } = { ...DefaultDrawGraphProps, ...DrawGraphProps }

    console.log({DrawGraphProps})

    useEffect(() => {
        if(canvasRef.current) {
            console.log(canvasRef.current)
        }
    }, [])

    return (
        <canvas height={height} width={width} ref={canvasRef} />
    );
}

export default DrawGraph
