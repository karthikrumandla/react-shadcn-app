import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { 
  ChevronLeft,
  Menu,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { VicidialMenu, getFilteredMenu } from './menuData';
import { getIcon } from './icons';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

interface MenuItemProps {
  item: any;
  level?: number;
  isSidebarOpen: boolean;
  onNavigate: (key: string) => void;
}

interface HoverSubmenuProps {
  item: any;
  position: { top: number; left: number };
  onNavigate: (key: string) => void;
  onClose: () => void;
}

function HoverSubmenu({ item, position, onNavigate, onClose }: HoverSubmenuProps) {
  const submenuRef = useRef<HTMLDivElement>(null);
  const [adjustedPosition, setAdjustedPosition] = useState(position);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (submenuRef.current && !submenuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  // Adjust position to prevent overflow
  useEffect(() => {
    if (submenuRef.current) {
      const submenuRect = submenuRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      let newTop = position.top;
      
      // If submenu would overflow bottom of viewport, adjust position
      if (submenuRect.bottom > viewportHeight - 10) {
        newTop = viewportHeight - submenuRect.height - 10;
      }
      
      // If submenu would overflow top of viewport, adjust position
      if (newTop < 10) {
        newTop = 10;
      }
      
      setAdjustedPosition(prev => ({ ...prev, top: newTop }));
    }
  }, [position]);

  return (
    <div
      ref={submenuRef}
      className="fixed z-50 bg-popover border rounded-lg shadow-lg p-2 min-w-48 max-w-64 max-h-[80vh] overflow-y-auto hover-submenu"
      style={{
        top: adjustedPosition.top,
        left: adjustedPosition.left,
      }}
    >
      <div className="space-y-1">
        {item.children.map((child: any) => (
          <Button
            key={child.key}
            variant="ghost"
            className="w-full justify-start gap-3 h-auto min-h-9 py-2 px-3 text-sm font-normal hover:bg-accent"
            onClick={() => {
              onNavigate(child.key);
              onClose();
            }}
          >
            <div className="flex-shrink-0">
              {child.icon && getIcon(child.icon)}
            </div>
            <span className="text-left flex-1 whitespace-normal text-wrap">{child.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}

function MenuItemComponent({ item, level = 0, isSidebarOpen, onNavigate }: MenuItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showSubmenu, setShowSubmenu] = useState(false);
  const [submenuPosition, setSubmenuPosition] = useState({ top: 0, left: 0 });
  const itemRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout>();
  const location = useLocation();
  const isActive = location.pathname === `/${item.key}`;
  const hasChildren = item.children && item.children.length > 0;

  const handleClick = () => {
    if (hasChildren) {
      if (isSidebarOpen) {
        setIsExpanded(!isExpanded);
      }
      // In collapsed mode, clicking doesn't open submenu - only hover does
    } else {
      onNavigate(item.key);
    }
  };

  const handleMouseEnter = () => {
    if (!isSidebarOpen && hasChildren && itemRef.current) {
      // Clear any existing timeout
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      
      const rect = itemRef.current.getBoundingClientRect();
      setSubmenuPosition({
        top: rect.top,
        left: rect.right + 8, // Show to the right of the icon
      });
      setShowSubmenu(true);
    }
  };

  const handleMouseLeave = () => {
    // Set a timeout to close the submenu
    hoverTimeoutRef.current = setTimeout(() => {
      setShowSubmenu(false);
    }, 300); // 300ms delay before closing
  };

  const handleSubmenuEnter = () => {
    // Clear the timeout when entering submenu
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };

  const handleSubmenuLeave = () => {
    // Close submenu when leaving it
    hoverTimeoutRef.current = setTimeout(() => {
      setShowSubmenu(false);
    }, 300);
  };

  const handleSubmenuClose = () => {
    setShowSubmenu(false);
  };

  // Clean up timeouts on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  // For collapsed sidebar, show all items with icon and label below
  if (!isSidebarOpen) {
    return (
      <>
        <div 
          ref={itemRef}
          className="relative group mb-1"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <Button
            variant={isActive ? "secondary" : "ghost"}
            size="icon"
            className="w-full h-14 flex flex-col items-center justify-center gap-0 p-1 relative"
            onClick={handleClick}
          >
            <div className="flex items-center justify-center h-5 w-5 mb-1">
              {item.icon && getIcon(item.icon)}
            </div>
            <span className="text-[10px] leading-tight font-normal text-center break-words line-clamp-2 min-h-[2rem] flex items-center justify-center">
              {item.label}
            </span>
            {hasChildren && (
              <div className="absolute top-1 right-1">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              </div>
            )}
          </Button>
        </div>

        {/* Hover Submenu */}
        {showSubmenu && hasChildren && (
          <div
            onMouseEnter={handleSubmenuEnter}
            onMouseLeave={handleSubmenuLeave}
          >
            <HoverSubmenu
              item={item}
              position={submenuPosition}
              onNavigate={onNavigate}
              onClose={handleSubmenuClose}
            />
          </div>
        )}
      </>
    );
  }

  // Expanded sidebar view
  return (
    <div>
      <Button
        variant={isActive ? "secondary" : "ghost"}
        className={cn(
          "w-full justify-start gap-3 transition-all duration-300 mb-1 h-auto min-h-10 py-2 px-3",
          !isSidebarOpen && "px-2"
        )}
        style={{ paddingLeft: `${16 + (level * 16)}px` }}
        onClick={handleClick}
      >
        <div className="flex-shrink-0">
          {item.icon && getIcon(item.icon)}
        </div>
        <span className={cn(
          "transition-all duration-300 flex-1 text-left text-sm font-normal",
          !isSidebarOpen && "opacity-0 w-0 hidden"
        )}>
          {item.label}
        </span>
        {hasChildren && (
          <div className={cn("transition-all duration-300 flex-shrink-0", !isSidebarOpen && "opacity-0")}>
            {isExpanded ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
          </div>
        )}
      </Button>

      {hasChildren && isExpanded && (
        <div className="overflow-hidden">
          {item.children.map((child: any) => (
            <MenuItemComponent
              key={child.key}
              item={child}
              level={level + 1}
              isSidebarOpen={isSidebarOpen}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Special component for mobile/expanded view that shows nested menus properly
function ExpandedMenuItem({ item, level = 0, onNavigate }: { item: any; level?: number; onNavigate: (key: string) => void }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();
  const isActive = location.pathname === `/${item.key}`;
  const hasChildren = item.children && item.children.length > 0;

  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    } else {
      onNavigate(item.key);
    }
  };

  return (
    <div>
      <Button
        variant={isActive ? "secondary" : "ghost"}
        className={cn(
          "w-full justify-start gap-3 mb-1 h-auto min-h-10 py-2 px-3",
        )}
        style={{ paddingLeft: `${16 + (level * 16)}px` }}
        onClick={handleClick}
      >
        <div className="flex-shrink-0">
          {item.icon && getIcon(item.icon)}
        </div>
        <span className="flex-1 text-left text-sm font-normal">
          {item.label}
        </span>
        {hasChildren && (
          <div className="flex-shrink-0">
            {isExpanded ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
          </div>
        )}
      </Button>

      {hasChildren && isExpanded && (
        <div className="overflow-hidden">
          {item.children.map((child: any) => (
            <ExpandedMenuItem
              key={child.key}
              item={child}
              level={level + 1}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const filteredMenu = getFilteredMenu(user?.role || 'user');

  const handleNavigation = (key: string) => {
    navigate(`/${key}`);
    // Close sidebar on mobile after navigation
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-background border-r">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-4 flex-shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-primary-foreground font-bold text-sm">V</span>
          </div>
          <span className={cn(
            "font-semibold text-lg transition-all duration-300 whitespace-nowrap",
            !isOpen && "opacity-0 w-0 overflow-hidden"
          )}>
            VICIDIAL
          </span>
        </div>
        
        {isOpen && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="h-8 w-8 flex-shrink-0 hidden md:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        )}
      </div>

      <Separator />

      {/* Navigation */}
      <nav className="flex-1 p-2 overflow-y-auto overflow-x-hidden">
        <div className="space-y-1 w-full">
          {filteredMenu.map((item) => (
            isOpen ? (
              <ExpandedMenuItem
                key={item.key}
                item={item}
                onNavigate={handleNavigation}
              />
            ) : (
              <MenuItemComponent
                key={item.key}
                item={item}
                isSidebarOpen={isOpen}
                onNavigate={handleNavigation}
              />
            )
          ))}
        </div>
      </nav>

      {/* User Role Badge */}
      <div className={cn(
        "p-3 border-t transition-all duration-300 flex-shrink-0",
        !isOpen && "px-2"
      )}>
        <div className="flex items-center gap-2 text-xs text-muted-foreground min-w-0">
          <div className={cn(
            "h-2 w-2 rounded-full flex-shrink-0",
            user?.role === 'admin' ? "bg-green-500" : "bg-blue-500"
          )} />
          <div className={cn(
            "transition-all duration-300 min-w-0 overflow-hidden",
            !isOpen && "opacity-0 w-0"
          )}>
            <div className="truncate">{user?.name}</div>
            <div className="text-[10px] capitalize">{user?.role}</div>
          </div>
        </div>
      </div>

      {/* Toggle Button for collapsed state */}
      {!isOpen && (
        <div className="p-2 border-t hidden md:block flex-shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(true)}
            className="w-full h-12 flex flex-col items-center justify-center gap-0 p-1"
          >
            <Menu className="h-4 w-4 mb-1" />
            <span className="text-[10px]">Expand</span>
          </Button>
        </div>
      )}
    </div>
  );

  // Mobile sidebar - always expanded
  const mobileSidebar = (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="left" className="p-0 w-80 max-w-[calc(100vw-2rem)]">
        <div className="flex h-full flex-col bg-background">
          {/* Mobile Header */}
          <div className="flex items-center justify-between p-4 flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">V</span>
              </div>
              <span className="font-semibold text-lg">VICIDIAL</span>
            </div>
          </div>

          <Separator />

          {/* Mobile Navigation */}
          <nav className="flex-1 p-2 overflow-y-auto">
            <div className="space-y-1">
              {filteredMenu.map((item) => (
                <ExpandedMenuItem
                  key={item.key}
                  item={item}
                  onNavigate={handleNavigation}
                />
              ))}
            </div>
          </nav>

          {/* Mobile User Info */}
          <div className="p-3 border-t">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className={cn(
                "h-2 w-2 rounded-full",
                user?.role === 'admin' ? "bg-green-500" : "bg-blue-500"
              )} />
              <div>
                <div>{user?.name}</div>
                <div className="text-[10px] capitalize">{user?.role}</div>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );

  // Desktop sidebar
  const desktopSidebar = (
    <div className={cn(
      "hidden md:flex transition-all duration-300 ease-in-out flex-shrink-0 h-full",
      isOpen ? "w-64" : "w-20"
    )}>
      {sidebarContent}
    </div>
  );

  return (
    <>
      {desktopSidebar}
      {mobileSidebar}
    </>
  );
}