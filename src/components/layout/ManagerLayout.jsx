import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { Outlet } from 'react-router-dom';



const ManagerLayout = () => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLink = [
        { label: 'Dashboard', path: '/manager', icon: 'LayoutDashboard', roles: ['admin'] },
        { label: 'PnL', path: '/manager/pnl', icon: 'LayoutDashboard', roles: ['admin'] },
        { label: 'Drugs', path: '/manager/drugs', icon: 'Users', roles: ['admin'] },
        { label: 'Payments', path: '/manager/payment', icon: 'Users', roles: ['admin'] },
        { label: 'Dispense', path: '/manager/sale/new', icon: 'Users', roles: ['admin'] },


        /*{ label: 'Patients', path: '/manager/patient', icon: 'Users', roles: ['admin'] },*/
        { label: 'DrugBatch', path: '/manager/drugBatch', icon: 'Users', roles: ['admin'] },
        /*{ label: 'Add DrugBatch', path: '/manager/addDrugBatch', icon: 'Users', roles: ['admin'] },*/
        /*{ label: 'Rates', path: '/manager/rates', icon: 'Users', roles: ['admin'] },*/
        { label: 'Drug Sales', path: '/manager/drugSale', icon: 'Users', roles: ['admin'] },
  /*      { label: 'Lab Test', path: '/manager/labTest', icon: 'Users', roles: ['admin'] },*/
        { label: 'Staff', path: '/manager/staff', icon: 'Users', roles: ['admin'] },


        /*
                { label: 'All Drug Sales', path: '/pharmacy/all-sales', icon: 'Receipt', roles: ['pharmasist'] },
        */

    ]

    return (
        <div className="min-h-screen bg-background">
            {/* Mobile Menu Overlay */}
            <div className="lg:hidden">
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                    <SheetTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="fixed top-4 left-4 z-50"
                        >
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-72 p-0">
                        <div className="h-full">
                            <Sidebar collapsed={false} onToggleCollapse={() => {}} />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:block">
                <Sidebar
                    collapsed={sidebarCollapsed}
                    onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
                    navLinks={navLink}
                />
            </div>

            {/* Main Content Area */}
            <div
                className={cn(
                    "transition-all duration-300 min-h-screen flex flex-col",
                    sidebarCollapsed ? "lg:ml-16" : "lg:ml-64"
                )}
            >
                <TopBar onMenuClick={() => setMobileOpen(true)} />
                <main className="flex-1 p-4 lg:p-6 overflow-auto">
                    <div className="max-w-7xl mx-auto animate-fade-in">
                        <Outlet/>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ManagerLayout;
