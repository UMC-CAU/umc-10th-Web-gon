import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Plus } from 'lucide-react';
import Header from './Header';
import Sidebar from './Sidebar';
import AddLPModal from './AddLPModal';
import { useSidebar } from '../hooks/useSidebar';

export default function Layout() {
  const { isOpen, close, toggle } = useSidebar();
  const [isAddLPModalOpen, setIsAddLPModalOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#121212] font-sans text-white">
      <Sidebar isOpen={isOpen} onClose={close} />
      <div className="flex flex-1 flex-col">
        <Header onMenuClick={toggle} />
        <main className="relative mt-16 flex-1 p-6">
          <Outlet />
          <button
            type="button"
            aria-label="LP 작성 모달 열기"
            onClick={() => setIsAddLPModalOpen(true)}
            className="fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-pink-500 text-3xl text-white shadow-lg transition-colors hover:bg-pink-600"
          >
            <Plus size={30} />
          </button>
          <AddLPModal isOpen={isAddLPModalOpen} onClose={() => setIsAddLPModalOpen(false)} />
        </main>
      </div>
    </div>
  );
}
