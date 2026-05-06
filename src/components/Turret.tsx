import { useMemo } from 'react';
import * as THREE from 'three';
import { TRIANGLES, VERTICES, VERTEX_LABELS } from '../lib/turret';
import { Html, Line } from '@react-three/drei';

type Props = {
  matrix: Float32Array; // mat4 column-major
  color?: string;
  opacity?: number;
  showLabels?: boolean;
  showVertices?: boolean;
};

export default function Turret({
  matrix,
  color = '#7c5cff',
  opacity = 0.55,
  showLabels = true,
  showVertices = true,
}: Props) {
  const m4 = useMemo(() => new THREE.Matrix4().fromArray(matrix), [matrix]);

  const transformed = useMemo(() => {
    return VERTICES.map(([x, y, z]) => {
      const v = new THREE.Vector3(x, y, z).applyMatrix4(m4);
      return v;
    });
  }, [m4]);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const positions: number[] = [];
    for (const [a, b, c] of TRIANGLES) {
      const va = transformed[a];
      const vb = transformed[b];
      const vc = transformed[c];
      positions.push(va.x, va.y, va.z, vb.x, vb.y, vb.z, vc.x, vc.y, vc.z);
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.computeVertexNormals();
    return g;
  }, [transformed]);

  // Aristas para wireframe limpio.
  const edgePoints = useMemo(() => {
    const list: [THREE.Vector3, THREE.Vector3][] = [];
    const baseEdges: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [0, 4], [1, 4], [2, 4], [3, 4],
    ];
    for (const [a, b] of baseEdges) list.push([transformed[a], transformed[b]]);
    return list;
  }, [transformed]);

  return (
    <group>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={opacity}
          metalness={0.2}
          roughness={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
      {edgePoints.map(([a, b], i) => (
        <Line
          key={i}
          points={[a.toArray(), b.toArray()]}
          color={color}
          lineWidth={1.5}
          transparent
          opacity={0.95}
        />
      ))}
      {showVertices &&
        transformed.map((v, i) => (
          <mesh key={i} position={[v.x, v.y, v.z]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color="#22d3ee" />
          </mesh>
        ))}
      {showLabels &&
        transformed.map((v, i) => (
          <Html
            key={i}
            position={[v.x, v.y + 0.18, v.z]}
            center
            distanceFactor={8}
            style={{
              pointerEvents: 'none',
              fontSize: 12,
              color: '#22d3ee',
              fontFamily: 'ui-monospace, monospace',
              textShadow: '0 1px 2px #000',
              whiteSpace: 'nowrap',
            }}
          >
            {VERTEX_LABELS[i]}
          </Html>
        ))}
    </group>
  );
}
