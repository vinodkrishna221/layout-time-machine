import { useLayout } from '../context/LayoutContext';
import { Download, Pencil, Trash2, Square, Circle, Minus } from 'lucide-react';
import html2canvas from 'html2canvas';
import { cn } from '../lib/utils';

export const Toolbar = () => {
    const { isDrawingMode, setIsDrawingMode, clearDrawing, drawingPaths, currentTool, setCurrentTool } = useLayout();

    const handleExport = async () => {
        const element = document.getElementById('layout-canvas');
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                scale: 2,
                backgroundColor: null,
                useCORS: true,
            });

            const link = document.createElement('a');
            link.download = `layout-time-machine-${Date.now()}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (err) {
            console.error("Export failed:", err);
        }
    };

    return (
        <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-10">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => setIsDrawingMode(!isDrawingMode)}
                    className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-md transition-colors font-medium mr-2",
                        isDrawingMode
                            ? "bg-purple-100 text-purple-700 border border-purple-200"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-transparent"
                    )}
                >
                    <Pencil className="w-4 h-4" />
                    {isDrawingMode ? 'Drawing Mode On' : 'Draw'}
                </button>

                {isDrawingMode && (
                    <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg border border-gray-200">
                        <button
                            onClick={() => setCurrentTool('pencil')}
                            className={cn("p-2 rounded-md transition-all", currentTool === 'pencil' ? "bg-white shadow-sm text-purple-600" : "text-gray-500 hover:text-gray-700")}
                            title="Pencil"
                        >
                            <Pencil className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setCurrentTool('rect')}
                            className={cn("p-2 rounded-md transition-all", currentTool === 'rect' ? "bg-white shadow-sm text-purple-600" : "text-gray-500 hover:text-gray-700")}
                            title="Rectangle"
                        >
                            <Square className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setCurrentTool('circle')}
                            className={cn("p-2 rounded-md transition-all", currentTool === 'circle' ? "bg-white shadow-sm text-purple-600" : "text-gray-500 hover:text-gray-700")}
                            title="Circle"
                        >
                            <Circle className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setCurrentTool('line')}
                            className={cn("p-2 rounded-md transition-all", currentTool === 'line' ? "bg-white shadow-sm text-purple-600" : "text-gray-500 hover:text-gray-700")}
                            title="Line"
                        >
                            <Minus className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {drawingPaths.length > 0 && (
                    <button
                        onClick={clearDrawing}
                        className="flex items-center gap-2 px-4 py-2 rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition-colors font-medium text-sm"
                    >
                        <Trash2 className="w-4 h-4" />
                        Clear Drawing
                    </button>
                )}
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={handleExport}
                    className="flex items-center gap-2 px-6 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg transform active:scale-95 duration-200"
                >
                    <Download className="w-4 h-4" />
                    Export PNG
                </button>
            </div>
        </div>
    );
};
