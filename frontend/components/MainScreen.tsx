import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { FilterPanel } from './FilterPanel';
import { CommunicationList } from './CommunicationList';
import { RightPanel } from './RightPanel';
import { DetailsDrawer } from './DetailsDrawer';
import { AdminModal } from './AdminModal';

export function MainScreen() {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F4F4F6]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Content Area with 3 columns */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-8">
            <div className="flex gap-6">
              {/* Left Filter Panel */}
              <FilterPanel />

              {/* Main Communication List */}
              <CommunicationList
                onCardClick={() => setIsDetailsOpen(true)}
                onAddClick={() => setIsAdminModalOpen(true)}
              />

              {/* Right Panel */}
              <RightPanel />
            </div>
          </div>
        </div>
      </div>

      {/* Details Drawer */}
      <DetailsDrawer isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)} />

      {/* Admin Modal */}
      <AdminModal isOpen={isAdminModalOpen} onClose={() => setIsAdminModalOpen(false)} />
    </div>
  );
}
