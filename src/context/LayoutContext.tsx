import { createContext, useContext, useState, ReactNode } from 'react';

export type ToolType = 'pencil' | 'rect' | 'circle' | 'line';

export interface LayoutItem {
    id: string;
    type: 'header' | 'hero' | 'grid' | 'footer' | 'text' | 'image';
    content: any;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
}

export interface DrawingPath {
    id: string;
    type: ToolType;
    points: { x: number; y: number }[];
    color: string;
    width: number;
}

export interface Page {
    id: string;
    name: string;
    items: LayoutItem[];
    drawingPaths: DrawingPath[];
}

interface LayoutContextType {
    pages: Page[];
    currentPageId: string;
    addPage: () => void;
    switchPage: (id: string) => void;
    deletePage: (id: string) => void;

    items: LayoutItem[]; // Derived from current page
    addItem: (item: LayoutItem) => void;
    updateItem: (id: string, updates: Partial<LayoutItem>) => void;
    removeItem: (id: string) => void;

    drawingPaths: DrawingPath[]; // Derived from current page
    addDrawingPath: (path: DrawingPath) => void;
    clearDrawing: () => void;

    isDrawingMode: boolean;
    setIsDrawingMode: (isDrawing: boolean) => void;
    currentTool: ToolType;
    setCurrentTool: (tool: ToolType) => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export const LayoutProvider = ({ children }: { children: ReactNode }) => {
    const [pages, setPages] = useState<Page[]>([
        { id: 'page-1', name: 'Home', items: [], drawingPaths: [] }
    ]);
    const [currentPageId, setCurrentPageId] = useState<string>('page-1');
    const [isDrawingMode, setIsDrawingMode] = useState(false);
    const [currentTool, setCurrentTool] = useState<ToolType>('pencil');

    const currentPage = pages.find(p => p.id === currentPageId) || pages[0];
    const items = currentPage.items;
    const drawingPaths = currentPage.drawingPaths;

    const addPage = () => {
        const newPageId = `page-${Date.now()}`;
        setPages(prev => [...prev, { id: newPageId, name: `Page ${prev.length + 1}`, items: [], drawingPaths: [] }]);
        setCurrentPageId(newPageId);
    };

    const switchPage = (id: string) => {
        setCurrentPageId(id);
    };

    const deletePage = (id: string) => {
        if (pages.length <= 1) return;
        setPages(prev => prev.filter(p => p.id !== id));
        if (currentPageId === id) {
            setCurrentPageId(pages[0].id);
        }
    };

    const addItem = (item: LayoutItem) => {
        setPages(prev => prev.map(page => {
            if (page.id === currentPageId) {
                return { ...page, items: [...page.items, item] };
            }
            return page;
        }));
    };

    const updateItem = (id: string, updates: Partial<LayoutItem>) => {
        setPages(prev => prev.map(page => {
            if (page.id === currentPageId) {
                return {
                    ...page,
                    items: page.items.map(item => item.id === id ? { ...item, ...updates } : item)
                };
            }
            return page;
        }));
    };

    const removeItem = (id: string) => {
        setPages(prev => prev.map(page => {
            if (page.id === currentPageId) {
                return { ...page, items: page.items.filter(item => item.id !== id) };
            }
            return page;
        }));
    };

    const addDrawingPath = (path: DrawingPath) => {
        setPages(prev => prev.map(page => {
            if (page.id === currentPageId) {
                return { ...page, drawingPaths: [...page.drawingPaths, path] };
            }
            return page;
        }));
    };

    const clearDrawing = () => {
        setPages(prev => prev.map(page => {
            if (page.id === currentPageId) {
                return { ...page, drawingPaths: [] };
            }
            return page;
        }));
    };

    return (
        <LayoutContext.Provider
            value={{
                pages,
                currentPageId,
                addPage,
                switchPage,
                deletePage,
                items,
                addItem,
                updateItem,
                removeItem,
                drawingPaths,
                addDrawingPath,
                clearDrawing,
                isDrawingMode,
                setIsDrawingMode,
                currentTool,
                setCurrentTool,
            }}
        >
            {children}
        </LayoutContext.Provider>
    );
};

export const useLayout = () => {
    const context = useContext(LayoutContext);
    if (context === undefined) {
        throw new Error('useLayout must be used within a LayoutProvider');
    }
    return context;
};
