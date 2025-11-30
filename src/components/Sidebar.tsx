import { useLayout } from '../context/LayoutContext';
import { Monitor, Grid, Type, Image, Layout, FilePlus, File, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';

export const Sidebar = () => {
    const { pages, currentPageId, addPage, switchPage, deletePage, addItem } = useLayout();

    const handleAddItem = (type: 'header' | 'hero' | 'grid' | 'footer' | 'text' | 'image') => {
        addItem({
            id: Date.now().toString(),
            type,
            content: {},
            width: 300, // Default width
            height: 200, // Default height
            x: 50,
            y: 50
        });
    };

    return (
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-screen shadow-xl z-20">
            <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Layout className="w-5 h-5" />
                    Layout Time Machine
                </h2>

                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wider">Pages</label>
                        <button onClick={addPage} className="p-1 hover:bg-gray-100 rounded-md text-blue-600" title="Add Page">
                            <FilePlus className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto">
                        {pages.map((page) => (
                            <div
                                key={page.id}
                                className={cn(
                                    "px-4 py-2 rounded-lg flex items-center justify-between group transition-all duration-200 border",
                                    currentPageId === page.id
                                        ? "border-blue-500 bg-blue-50 text-blue-700 shadow-sm"
                                        : "border-transparent hover:bg-gray-50 text-gray-600 hover:text-gray-900"
                                )}
                            >
                                <button onClick={() => switchPage(page.id)} className="flex items-center gap-2 flex-1 text-left">
                                    <File className="w-4 h-4 opacity-70" />
                                    <span className="font-medium text-sm truncate">{page.name}</span>
                                </button>
                                {pages.length > 1 && (
                                    <button
                                        onClick={() => deletePage(page.id)}
                                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 text-red-500 rounded transition-all"
                                        title="Delete Page"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
                <label className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4 block">Components</label>
                <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => handleAddItem('hero')} className="p-4 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:shadow-md transition-all flex flex-col items-center gap-2 text-gray-600 group">
                        <Monitor className="w-6 h-6 group-hover:text-blue-500 transition-colors" />
                        <span className="text-xs font-medium">Hero</span>
                    </button>
                    <button onClick={() => handleAddItem('grid')} className="p-4 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:shadow-md transition-all flex flex-col items-center gap-2 text-gray-600 group">
                        <Grid className="w-6 h-6 group-hover:text-blue-500 transition-colors" />
                        <span className="text-xs font-medium">Grid</span>
                    </button>
                    <button onClick={() => handleAddItem('text')} className="p-4 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:shadow-md transition-all flex flex-col items-center gap-2 text-gray-600 group">
                        <Type className="w-6 h-6 group-hover:text-blue-500 transition-colors" />
                        <span className="text-xs font-medium">Text</span>
                    </button>
                    <button onClick={() => handleAddItem('image')} className="p-4 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:shadow-md transition-all flex flex-col items-center gap-2 text-gray-600 group">
                        <Image className="w-6 h-6 group-hover:text-blue-500 transition-colors" />
                        <span className="text-xs font-medium">Image</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
