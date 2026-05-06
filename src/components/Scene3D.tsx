import { Canvas } from '@react-three/fiber';
import { Grid, OrbitControls } from '@react-three/drei';
import Turret from './Turret';
import { identity } from '../lib/matrix';
import { buildAnimMatrix, useStore } from '../store';
import { useMemo } from 'react';

export default function Scene3D() {
  const s = useStore((st) => st.s);
  const theta = useStore((st) => st.theta);
  const tx = useStore((st) => st.tx);
  const ty = useStore((st) => st.ty);
  const tz = useStore((st) => st.tz);
  const animProgress = useStore((st) => st.animProgress);

  const liveMatrix = useMemo(
    () => buildAnimMatrix({ s, theta, tx, ty, tz }, animProgress),
    [s, theta, tx, ty, tz, animProgress],
  );
  const ghostMatrix = useMemo(() => identity(), []);

  return (
    <Canvas
      shadows
      camera={{ position: [7, 6, 9], fov: 50 }}
      gl={{ antialias: true, alpha: false }}
      style={{ background: 'linear-gradient(180deg, #0b0f17 0%, #0f1626 100%)', touchAction: 'none' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[6, 10, 6]}
        intensity={1.1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <Grid
        args={[40, 40]}
        cellSize={1}
        cellThickness={0.6}
        cellColor="#26314a"
        sectionSize={5}
        sectionThickness={1.2}
        sectionColor="#3a4b73"
        fadeDistance={40}
        fadeStrength={1}
        infiniteGrid
        position={[0, 0, 0]}
      />
      {/* Ejes XYZ */}
      <Axis from={[0, 0, 0]} to={[3, 0, 0]} color="#f87171" label="X" />
      <Axis from={[0, 0, 0]} to={[0, 3, 0]} color="#34d399" label="Y" />
      <Axis from={[0, 0, 0]} to={[0, 0, 3]} color="#22d3ee" label="Z" />

      {/* Torreta fantasma en Model Space (referencia) */}
      <Turret
        matrix={ghostMatrix}
        color="#475569"
        opacity={0.18}
        showLabels={false}
        showVertices={false}
      />
      {/* Torreta transformada (vivo) */}
      <Turret matrix={liveMatrix} color="#7c5cff" opacity={0.65} />

      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        enablePan
        minDistance={3}
        maxDistance={40}
        target={[1, 1, 0]}
      />
    </Canvas>
  );
}

function Axis({
  from,
  to,
  color,
  label,
}: {
  from: [number, number, number];
  to: [number, number, number];
  color: string;
  label: string;
}) {
  const dir = [to[0] - from[0], to[1] - from[1], to[2] - from[2]] as [number, number, number];
  const len = Math.hypot(...dir);
  return (
    <group>
      <mesh position={[(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2]}>
        <boxGeometry args={[
          dir[0] !== 0 ? len : 0.02,
          dir[1] !== 0 ? len : 0.02,
          dir[2] !== 0 ? len : 0.02,
        ]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}
