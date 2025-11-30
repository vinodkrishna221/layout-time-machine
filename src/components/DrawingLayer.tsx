import React, { useRef, useState } from 'react';
import { useLayout, DrawingPath } from '../context/LayoutContext';

export const DrawingLayer = () => {
    const { isDrawingMode, addDrawingPath, drawingPaths, currentTool } = useLayout();
    const svgRef = useRef<SVGSVGElement>(null);
    const [currentPath, setCurrentPath] = useState<{ x: number; y: number }[]>([]);
    const [isDrawing, setIsDrawing] = useState(false);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!isDrawingMode) return;
        setIsDrawing(true);
        const point = getCoordinates(e);
        setCurrentPath([point]);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDrawing || !isDrawingMode) return;
        const point = getCoordinates(e);
        if (currentTool === 'pencil') {
            setCurrentPath((prev) => [...prev, point]);
        } else {
            // For shapes, we only need start and current point
            setCurrentPath((prev) => [prev[0], point]);
        }
    };

    const handleMouseUp = () => {
        if (!isDrawing || !isDrawingMode) return;
        setIsDrawing(false);
        if (currentPath.length > 0) {
            const newPath: DrawingPath = {
                id: Date.now().toString(),
                type: currentTool,
                points: currentPath,
                color: 'black',
                width: 3,
            };
            addDrawingPath(newPath);
            setCurrentPath([]);
        }
    };

    const getCoordinates = (e: React.MouseEvent) => {
        if (!svgRef.current) return { x: 0, y: 0 };
        const rect = svgRef.current.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };
    };

    const pointsToPath = (points: { x: number; y: number }[]) => {
        if (points.length === 0) return '';
        const d = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
        return d;
    };

    const renderShape = (path: DrawingPath | { type: string, points: { x: number; y: number }[], color: string, width: number }) => {
        const { type, points, color, width } = path;
        if (points.length < 1) return null;

        if (type === 'pencil') {
            return (
                <path
                    d={pointsToPath(points)}
                    stroke={color}
                    strokeWidth={width}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            );
        }

        const start = points[0];
        const end = points[points.length - 1];

        if (type === 'line') {
            return (
                <line
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    stroke={color}
                    strokeWidth={width}
                    strokeLinecap="round"
                />
            );
        }

        if (type === 'rect') {
            const x = Math.min(start.x, end.x);
            const y = Math.min(start.y, end.y);
            const w = Math.abs(end.x - start.x);
            const h = Math.abs(end.y - start.y);
            return (
                <rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    stroke={color}
                    strokeWidth={width}
                    fill="none"
                />
            );
        }

        if (type === 'circle') {
            const r = Math.sqrt(Math.pow(end.x - start.x, 2) + Math.pow(end.y - start.y, 2));
            return (
                <circle
                    cx={start.x}
                    cy={start.y}
                    r={r}
                    stroke={color}
                    strokeWidth={width}
                    fill="none"
                />
            );
        }

        return null;
    };

    return (
        <svg
            ref={svgRef}
            className={`absolute inset-0 w-full h-full pointer-events-none ${isDrawingMode ? 'pointer-events-auto cursor-crosshair' : ''}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
        >
            {drawingPaths.map((path) => (
                <React.Fragment key={path.id}>
                    {renderShape(path)}
                </React.Fragment>
            ))}
            {currentPath.length > 0 && (
                <React.Fragment>
                    {renderShape({
                        type: currentTool,
                        points: currentPath,
                        color: 'black',
                        width: 3
                    })}
                </React.Fragment>
            )}
        </svg>
    );
};
