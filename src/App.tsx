import { LayoutProvider } from './context/LayoutContext';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { Toolbar } from './components/Toolbar';

function App() {
    return (
        <LayoutProvider>
            <div className="flex h-screen bg-gray-100 overflow-hidden font-sans">
                <Sidebar />
                <div className="flex-1 flex flex-col h-screen overflow-hidden">
                    <Toolbar />
                    <Canvas />
                </div>
            </div>
        </LayoutProvider>
    );
}

export default App;
