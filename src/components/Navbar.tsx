
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { GraduationCap, LineChart, BarChart4, Info, History, Star } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md",
        scrolled 
          ? "bg-background/90 border-b shadow-sm py-3" 
          : "bg-transparent py-4"
      )}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-primary rounded-lg p-1.5 text-primary-foreground">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">AcademiPredict</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-10">
          <NavLink href="/" active={isActive("/")}>
            Home
          </NavLink>
          <NavLink href="/predict" active={isActive("/predict")}>
            Predict
          </NavLink>
          <NavLink href="/results" active={isActive("/results")}>
            Results
          </NavLink>
          <NavLink href="/history" active={isActive("/history")}>
            History
          </NavLink>
          <NavLink href="/about" active={isActive("/about")}>
            About
          </NavLink>
        </div>

        <div className="md:hidden flex items-center">
          <MobileNav />
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ 
  href, 
  active, 
  children 
}: { 
  href: string; 
  active: boolean; 
  children: React.ReactNode;
}) => {
  return (
    <Link
      to={href}
      className={cn(
        "relative inline-block transition-colors duration-300 hover:text-primary font-medium",
        active 
          ? "text-primary" 
          : "text-foreground/80"
      )}
    >
      {children}
      {active && (
        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />
      )}
    </Link>
  );
};

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <div className="relative">
      <button
        onClick={toggleMenu}
        className="p-2 focus:outline-none"
        aria-label="Toggle menu"
      >
        <div className="w-6 flex flex-col gap-1.5">
          <span 
            className={cn(
              "block h-0.5 bg-foreground rounded transition-all duration-300", 
              isOpen && "rotate-45 translate-y-2"
            )} 
          />
          <span 
            className={cn(
              "block h-0.5 bg-foreground rounded transition-all duration-300", 
              isOpen && "opacity-0"
            )} 
          />
          <span 
            className={cn(
              "block h-0.5 bg-foreground rounded transition-all duration-300", 
              isOpen && "-rotate-45 -translate-y-2"
            )} 
          />
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-56 bg-card rounded-lg shadow-lg border animate-fade-in overflow-hidden">
          <div className="p-2 flex flex-col">
            <MobileNavLink href="/" icon={<GraduationCap className="h-4 w-4" />}>
              Home
            </MobileNavLink>
            <MobileNavLink href="/predict" icon={<LineChart className="h-4 w-4" />}>
              Predict
            </MobileNavLink>
            <MobileNavLink href="/results" icon={<BarChart4 className="h-4 w-4" />}>
              Results
            </MobileNavLink>
            <MobileNavLink href="/history" icon={<History className="h-4 w-4" />}>
              History
            </MobileNavLink>
            <MobileNavLink href="/about" icon={<Info className="h-4 w-4" />}>
              About
            </MobileNavLink>
          </div>
        </div>
      )}
    </div>
  );
};

const MobileNavLink = ({ 
  href, 
  icon, 
  children 
}: { 
  href: string; 
  icon: React.ReactNode; 
  children: React.ReactNode;
}) => {
  const location = useLocation();
  const isActive = location.pathname === href;

  return (
    <Link
      to={href}
      className={cn(
        "flex items-center space-x-2 px-3 py-2 rounded-md transition-colors",
        isActive 
          ? "bg-primary/10 text-primary" 
          : "hover:bg-accent"
      )}
    >
      {icon}
      <span>{children}</span>
    </Link>
  );
};

export default Navbar;
