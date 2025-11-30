import { useState } from 'react';
import { useLayout } from '../context/LayoutContext';
import { DrawingLayer } from './DrawingLayer';
import { ResizeHandle } from './ResizeHandle';
import { cn } from '../lib/utils';

export const Canvas = () => {
    const { items, removeItem, updateItem } = useLayout();
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

    const handleResize = (id: string, deltaX: number, deltaY: number) => {
        const item = items.find(i => i.id === id);
        if (!item) return;

        const newWidth = Math.max(100, (item.width || 300) + deltaX);
        const newHeight = Math.max(50, (item.height || 200) + deltaY);

        updateItem(id, { width: newWidth, height: newHeight });
    };

    return (
        <div
            className="flex-1 p-8 overflow-auto flex justify-center items-center relative bg-gray-100"
            onClick={() => setSelectedItemId(null)}
        >
            <div
                id="layout-canvas"
                className="w-[800px] h-[600px] relative bg-white shadow-2xl border border-gray-200 overflow-hidden"
            >
                <div className="absolute inset-0 p-8">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className={cn(
                                "absolute border-2 transition-colors group",
                                selectedItemId === item.id ? "border-blue-500 z-10" : "border-transparent hover:border-blue-300",
                            )}
                            style={{
                                width: item.width || 300,
                                height: item.height || 200,
                                left: item.x || 50,
                                top: item.y || 50,
                                // Simple absolute positioning for now, drag logic to be added later or assumed static for MVP resizing
                                position: 'relative' // Keeping relative for flow layout in this MVP phase, but resizing works on dimensions
                            }}
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedItemId(item.id);
                            }}
                        >
                            {/* Render item content based on type */}
                            <div className="w-full h-full overflow-hidden">
                                {item.type === 'hero' && (
                                    <div className="text-center py-8 bg-gray-50 h-full flex flex-col justify-center">
                                        <h1 className="text-3xl font-bold mb-2 text-gray-900">Hero Title</h1>
                                        <p className="text-gray-600 mb-4">Hero description goes here.</p>
                                        <button className="bg-blue-600 text-white px-4 py-2 rounded-md mx-auto">Action</button>
                                    </div>
                                )}
                                {item.type === 'grid' && (
                                    <div className="grid grid-cols-2 gap-2 h-full p-2 bg-gray-50">
                                        <div className="bg-gray-200 rounded"></div>
                                        <div className="bg-gray-200 rounded"></div>
                                        <div className="bg-gray-200 rounded"></div>
                                        <div className="bg-gray-200 rounded"></div>
                                    </div>
                                )}
                                {item.type === 'text' && (
                                    <div className="p-4 h-full bg-white overflow-auto">
                                        <h3 className="font-bold mb-2">Text Block</h3>
                                        <p className="text-sm text-gray-600">Lorem ipsum dolor sit amet.</p>
                                    </div>
                                )}
                                {item.type === 'image' && (
                                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                                        Image
                                    </div>
                                )}
                            </div>

                            {/* Resize Handle (only SE for MVP simplicity) */}
                            {selectedItemId === item.id && (
                                <ResizeHandle
                                    position="se"
                                    onResize={(dx, dy) => handleResize(item.id, dx, dy)}
                                />
                            )}

                            {/* Delete button */}
                            {selectedItemId === item.id && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); removeItem(item.id); }}
                                    className="absolute -top-3 -right-3 bg-red-500 text-white p-1 rounded-full w-6 h-6 flex items-center justify-center shadow-md z-20 hover:bg-red-600"
                                >
                                    &times;
                                </button>
                            )}
                        </div>
                    ))}

                    {items.length === 0 && (
                        <div className="flex items-center justify-center h-full opacity-30 pointer-events-none">
                            <div className="text-center">
                                <p className="text-xl font-medium text-gray-400">Empty Page</p>
                                <p className="text-sm text-gray-400">Add items from the sidebar</p>
                            </div>
                        </div>
                    )}
                </div>

                <DrawingLayer />
            </div>
        </div>
    );
};
