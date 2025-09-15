import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Camera, LogIn, Menu, X, Waves } from "lucide-react";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Map", path: "/map" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 999,
        background: "linear-gradient(90deg, #181022 0%, #7c3aed 100%)",
        boxShadow: "0 4px 24px 0 #a78bfa80",
        backdropFilter: "blur(8px)",
        borderBottom: "2px solid #a78bfa",
      }}
      className="w-full"
    >
      <div className="flex items-center justify-between px-10 py-4">
        {/* Logo */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => navigate("/")}
          onKeyDown={(e) => e.key === "Enter" && navigate("/")}
          aria-label="Home"
          className="flex items-center gap-3 font-bold text-2xl cursor-pointer text-[#a78bfa] drop-shadow-lg"
        >
          <span className="bg-[#7c3aed] rounded-lg p-1">
            <Waves size={32} color="#fff" />
          </span>
          Ocean Sentinel
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <li key={item.path}>
              <button
                onClick={() => navigate(item.path)}
                className={`transition px-4 py-2 rounded-md font-medium ${isActive(item.path)
                  ? "bg-[#a78bfa] text-[#181022] shadow-lg"
                  : "text-[#ede9fe] hover:bg-[#322081] hover:text-[#a78bfa]"
                  }`}
                style={{
                  fontWeight: 600,
                  fontSize: "1.06rem"
                }}
              >
                {item.name}
              </button>
            </li>
          ))}

          {/* Action Buttons */}
          <li>
            <Button
              onClick={() => navigate("/report")}
              style={{
                background: "linear-gradient(90deg,#a78bfa 10%,#7c3aed 80%)",
                color: "#fff",
                boxShadow: "0 2px 12px #7c3aed80",
                borderRadius: 10,
                border: "none",
                fontWeight: 700,
                fontSize: "1.06rem",
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "0.7em 1.25em",
              }}
            >
              <Camera size={18} />
              Report Hazard
            </Button>
          </li>
          <li>
            <Button
              onClick={() => navigate("/login")}
              style={{
                background: "#7c3aed",
                color: "#fff",
                boxShadow: "0 2px 12px #a78bfa60",
                borderRadius: 10,
                border: "none",
                fontWeight: 700,
                fontSize: "1.06rem",
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "0.7em 1.25em"
              }}
            >
              <LogIn size={18} />
              Login
            </Button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          className="md:hidden bg-transparent border-none text-[#a78bfa] focus:outline-none"
        >
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className="md:hidden w-full px-6 pb-5 pt-2"
          style={{
            background: "linear-gradient(90deg, #181022 20%, #7c3aed 100%)",
            boxShadow: "0 2px 12px #7c3aed80",
            borderBottom: "2px solid #a78bfa"
          }}
        >
          <ul className="flex flex-col gap-3 items-start">
            {navItems.map((item) => (
              <li key={item.path}>
                <button
                  onClick={() => {
                    navigate(item.path);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 rounded-md font-medium ${isActive(item.path)
                    ? "bg-[#a78bfa] text-[#181022] shadow-lg"
                    : "text-[#ede9fe] hover:bg-[#322081] hover:text-[#a78bfa]"
                    }`}
                  style={{
                    fontWeight: 600,
                    fontSize: "1.03rem"
                  }}
                >
                  {item.name}
                </button>
              </li>
            ))}
            <li>
              <Button
                onClick={() => {
                  navigate("/report");
                  setIsMenuOpen(false);
                }}
                style={{
                  background: "linear-gradient(90deg,#a78bfa 10%,#7c3aed 90%)",
                  color: "#fff",
                  boxShadow: "0 2px 12px #7c3aed80",
                  borderRadius: 10,
                  border: "none",
                  fontWeight: 700,
                  fontSize: "1.03rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  marginTop: "3px",
                  padding: "0.7em 1.25em"
                }}
              >
                <Camera size={18} />
                Report Hazard
              </Button>
            </li>
            <li>
              <Button
                onClick={() => {
                  navigate("/login");
                  setIsMenuOpen(false);
                }}
                style={{
                  background: "#7c3aed",
                  color: "#fff",
                  boxShadow: "0 2px 12px #a78bfa60",
                  borderRadius: 10,
                  border: "none",
                  fontWeight: 700,
                  fontSize: "1.03rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  marginTop: "4px",
                  padding: "0.7em 1.25em",
                }}
              >
                <LogIn size={18} />
                Login
              </Button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};
