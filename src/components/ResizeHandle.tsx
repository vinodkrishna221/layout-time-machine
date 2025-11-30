import { useState, useEffect } from 'react';

interface ResizeHandleProps {
    onResize: (deltaX: number, deltaY: number) => void;
    position: 'se' | 'sw' | 'ne' | 'nw';
}

export const ResizeHandle = ({ onResize, position }: ResizeHandleProps) => {
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isDragging) return;
            onResize(e.movementX, e.movementY);
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, onResize]);

    const cursorClass = {
        se: 'cursor-se-resize',
        sw: 'cursor-sw-resize',
        ne: 'cursor-ne-resize',
        nw: 'cursor-nw-resize',
    }[position];

    const positionClass = {
        se: 'bottom-0 right-0',
        sw: 'bottom-0 left-0',
        ne: 'top-0 right-0',
        nw: 'top-0 left-0',
    }[position];

    return (
        <div
            className={`absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-md z-20 ${positionClass} ${cursorClass} -m-2`}
            onMouseDown={(e) => {
                e.stopPropagation();
                setIsDragging(true);
            }}
        />
    );
};
