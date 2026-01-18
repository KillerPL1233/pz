"use client";
import {RightPanel} from "@/components/RightPanel";
import {CommunicationList} from "@/components/CommunicationList";
import {FilterPanel} from "@/components/FilterPanel";
import {useState} from "react";
import {DetailsDrawer} from "@/components/DetailsDrawer";
import {AdminModal} from "@/components/AdminModal";
import InstitutionsMap from "@/components/InstitutionsMap";


export default function Home() {
    const [isDetailsOpen, setIsDetailsOpen] = useState(false);
    const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  return (
    <div className="flex h-screen bg-[#F4F4F6]">
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}

        {/* Content Area with 3 columns */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-8">
            <div className="flex gap-6">
              {/* Left Filter Panel */}
              <FilterPanel />

              {/* Center column */}
              <div className="flex-1"></div>

              {/* Map of institutions */}
              <div className="mb-6">
              <InstitutionsMap />
              </div>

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
