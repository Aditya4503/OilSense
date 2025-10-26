import { Sheet, SheetContent } from '../ui/sheet';
import { 
  Smartphone, Settings, HelpCircle, Handshake, 
  Info, LogOut, Shield, Bell, Globe, ChevronRight
} from 'lucide-react';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Separator } from '../ui/separator';

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

const menuItems = [
  {
    id: 'devices',
    label: 'My IoT Devices',
    description: 'Smart Kitchen Tracker',
    icon: Smartphone,
    color: 'text-purple-600',
    bg: 'bg-purple-50'
  },
  {
    id: 'settings',
    label: 'Settings',
    description: 'Language, Privacy, Notifications',
    icon: Settings,
    color: 'text-gray-600',
    bg: 'bg-gray-50'
  },
  {
    id: 'help',
    label: 'Help & Support',
    description: 'FAQ and contact us',
    icon: HelpCircle,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    id: 'partner',
    label: 'Partner With Us',
    description: 'For restaurants & canteens',
    icon: Handshake,
    color: 'text-orange-600',
    bg: 'bg-orange-50'
  },
  {
    id: 'about',
    label: 'About SwasthTel',
    description: 'Our mission and vision',
    icon: Info,
    color: 'text-green-600',
    bg: 'bg-green-50'
  }
];

export function HamburgerMenu({ isOpen, onClose, onNavigate }: HamburgerMenuProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-80 p-0">
        <div className="flex flex-col h-full">
          {/* Header with User Info */}
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 pb-8">
            <div className="flex items-center gap-3 mb-4">
              <Avatar className="w-14 h-14 border-2 border-white/30">
                <AvatarFallback className="bg-gradient-to-br from-green-700 to-green-800 text-white">
                  PS
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-white">Priya Sharma</h2>
                <p className="text-sm text-green-100">priya.sharma@email.com</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="px-2">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className="w-full flex items-center gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors mb-1"
                  >
                    <div className={`w-11 h-11 ${item.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm text-gray-800">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.description}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  </button>
                );
              })}
            </nav>

            <Separator className="my-4" />

            {/* Logout Button */}
            <div className="px-2">
              <button
                onClick={() => onNavigate('logout')}
                className="w-full flex items-center gap-3 p-4 rounded-lg hover:bg-red-50 transition-colors text-red-600"
              >
                <div className="w-11 h-11 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <LogOut className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm text-red-600">Log Out</p>
                  <p className="text-xs text-red-500">Sign out of your account</p>
                </div>
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <p className="text-xs text-center text-gray-500">
              SwasthTel v1.0.0
            </p>
            <p className="text-xs text-center text-gray-400 mt-1">
              Reducing India's oil consumption, one meal at a time
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
