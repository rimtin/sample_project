import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import AvatarModel from "./components/AvatarModel";
import "./App.css";

export default function App() {
  const [measurements, setMeasurements] = useState({
    height: 175,
    shoulderWidth: 48,
    chest: 95,
    waist: 80,
  });

  function updateMeasurement(name, value) {
    setMeasurements({
      ...measurements,
      [name]: Number(value),
    });
  }

  return (
    <div className="app">
      <div className="background-overlay" />

      <div className="panel">
        <h2>Spoolara Armory</h2>
        <p>Measurement-based avatar using uploaded Meshy GLB.</p>

        <label>Height cm</label>
        <input
          type="number"
          value={measurements.height}
          onChange={(e) => updateMeasurement("height", e.target.value)}
        />

        <label>Shoulder Width cm</label>
        <input
          type="number"
          value={measurements.shoulderWidth}
          onChange={(e) => updateMeasurement("shoulderWidth", e.target.value)}
        />

        <label>Chest cm</label>
        <input
          type="number"
          value={measurements.chest}
          onChange={(e) => updateMeasurement("chest", e.target.value)}
        />

        <label>Waist cm</label>
        <input
          type="number"
          value={measurements.waist}
          onChange={(e) => updateMeasurement("waist", e.target.value)}
        />

        <div className="button-row">
          <button>Import STL</button>
          <button>Auto Fit</button>
          <button>Export STL</button>
        </div>

        <div className="info-box">
          <strong>Current Avatar</strong>
          <span>Height: {measurements.height} cm</span>
          <span>Shoulder: {measurements.shoulderWidth} cm</span>
          <span>Chest: {measurements.chest} cm</span>
          <span>Waist: {measurements.waist} cm</span>
        </div>
      </div>

      <Canvas
        className="three-canvas"
        camera={{
          position: [0, 1.25, 4.2],
          fov: 38,
        }}
        gl={{
          alpha: true,
          antialias: true,
        }}
      >
        {/* Do not add <color attach="background" /> here.
            That would hide the image background. */}

        <ambientLight intensity={3.2} />

        <hemisphereLight
          skyColor="#ffffff"
          groundColor="#777777"
          intensity={2.4}
        />

        <directionalLight
          position={[0, 3, 5]}
          intensity={3.5}
        />

        <directionalLight
          position={[0, 3, -5]}
          intensity={4}
        />

        <directionalLight
          position={[-5, 2.5, 0]}
          intensity={3}
        />

        <directionalLight
          position={[5, 2.5, 0]}
          intensity={3}
        />

        <pointLight
          position={[0, 1.1, -3]}
          intensity={25}
          distance={8}
        />

        <Suspense fallback={null}>
          <group position={[0, 0.35, 0]}>
            <AvatarModel
              height={measurements.height}
              shoulderWidth={measurements.shoulderWidth}
              chest={measurements.chest}
            />
          </group>
        </Suspense>

        <OrbitControls
          target={[0, 0.9, 0]}
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
        />
      </Canvas>
    </div>
  );
}