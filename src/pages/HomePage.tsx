import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";

const HomePage = () => (
  <>
    <Navigation />
    <div style={{ position: "relative", width: "100%", height: "85vh", overflow: "hidden" }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        {/* Just Environment */}
        <Environment preset="sunset" background />
        {/* Rotatable Camera */}
        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={2 * Math.PI / 3} />
      </Canvas>
      {/* Overlay Hero Content */}
      <div style={{
        position: "absolute",
        top: 0, left: 0,
        width: "100%", height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2,
        pointerEvents: "none"
      }}>
        <h1 style={{
          fontSize: '4.2rem',
          fontWeight: 800,
          color: 'white',
          textShadow: "0 4px 24px #000"
        }}>
          <span style={{ color: "#c4a1ff" }}>Protecting Our coastline Together</span>
        </h1>

        <div style={{
          marginTop: 32,
          display: "flex",
          gap: 18,
          pointerEvents: "auto"
        }}>
          <a href="/report" style={{
            padding: "0.9em 2em",
            borderRadius: 10,
            background: "#a78bfa",
            color: "#2d0066",
            fontWeight: 600,
            fontSize: "1.1em",
            textDecoration: "none",
            boxShadow: "0 2px 14px #7c3aed77"
          }}>
            📷 Report Ocean Hazard
          </a>
          <a href="/dashboard" style={{
            padding: "0.9em 2em",
            borderRadius: 10,
            background: "#181022",
            color: "#fff",
            fontWeight: 600,
            fontSize: "1.1em",
            textDecoration: "none",
            border: "1.5px solid #c4a1ff"
          }}>
            📊 View Dashboard
          </a>
        </div>
      </div>
    </div>
    <Footer />
  </>
);

export default HomePage;
