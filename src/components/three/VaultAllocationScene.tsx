"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { AllocationProfile } from "@/types/finance";

interface VaultAllocationSceneProps {
  profile: AllocationProfile;
  orbitEnabled: boolean;
  reducedMotion: boolean;
  onContextLost: () => void;
}

function TreasuryEnvironment() {
  const gl = useThree((s) => s.gl);
  const [envTex, setEnvTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color("#EDF0F2");

    const topGeo = new THREE.PlaneGeometry(16, 16);
    const topMat = new THREE.MeshBasicMaterial({ color: "#FFFFFF", side: THREE.DoubleSide });
    const topCard = new THREE.Mesh(topGeo, topMat);
    topCard.position.set(0, 7, 0);
    topCard.rotation.x = Math.PI / 2;
    envScene.add(topCard);

    const accentGeo = new THREE.PlaneGeometry(12, 8);
    const accentMat = new THREE.MeshBasicMaterial({ color: "#9CB4CB", side: THREE.DoubleSide });
    const accentCard = new THREE.Mesh(accentGeo, accentMat);
    accentCard.position.set(-7, 2, 5);
    accentCard.lookAt(0, 0, 0);
    envScene.add(accentCard);

    const target = pmrem.fromScene(envScene, 0.05);
    const raf = requestAnimationFrame(() => setEnvTex(target.texture));

    return () => {
      cancelAnimationFrame(raf);
      setEnvTex(null);
      target.dispose();
      topGeo.dispose();
      topMat.dispose();
      accentGeo.dispose();
      accentMat.dispose();
      pmrem.dispose();
    };
  }, [gl]);

  return envTex ? <primitive object={envTex} attach="environment" /> : null;
}

function AssetPillars({
  profile,
  orbitEnabled,
  reducedMotion,
}: {
  profile: AllocationProfile;
  orbitEnabled: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pillarRefs = useRef<(THREE.Mesh | null)[]>([]);
  const { camera, size } = useThree();
  const camTarget = useRef(new THREE.Vector3(5.6, 3.3, 6.8));

  const pcts = [
    profile.treasuryBillsPct,
    profile.shortDurationBondsPct,
    profile.moneyMarketUsdPct,
    profile.infrastructureCreditPct,
  ];

  useFrame((state, delta) => {
    const damp = reducedMotion ? 1 : Math.min(1, delta * 5.0);

    pillarRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const pct = pcts[idx] ?? 20;
      const targetHeight = 0.35 + (pct / 60) * 2.55;
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetHeight, damp);
      mesh.position.y = mesh.scale.y * 0.5 + 0.14;
    });

    if (groupRef.current && !orbitEnabled && !reducedMotion) {
      const targetRot = -0.35 + state.pointer.x * 0.18;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRot,
        damp
      );
    }

    if (!orbitEnabled) {
      const mobileScale = size.width < 600 ? 1.35 : 1.0;
      camTarget.current.set(5.4 * mobileScale, 3.2 * mobileScale, 6.6 * mobileScale);
      camera.position.lerp(camTarget.current, damp);
      camera.lookAt(0, 1.05, 0);
    }
  });

  const colors = ["#0B1A2F", "#1F4E8C", "#4B647D", "#1B6B50"];

  return (
    <group ref={groupRef} position={[0, -0.45, 0]}>
      {/* Precision Machined Base Ledger Plinth */}
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[5.4, 0.14, 2.3]} />
        <meshStandardMaterial color="#E5E6E0" roughness={0.55} metalness={0.18} />
      </mesh>
      {/* Brushed Brass Calibration Strip */}
      <mesh position={[0, 0.135, 1.1]}>
        <boxGeometry args={[5.4, 0.02, 0.04]} />
        <meshStandardMaterial color="#1F4E8C" metalness={0.65} roughness={0.28} />
      </mesh>

      {/* Four Metallic Sovereign / Yield Tranche Monoliths */}
      {[-1.8, -0.6, 0.6, 1.8].map((x, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            pillarRefs.current[idx] = el;
          }}
          position={[x, 0.8, 0]}
        >
          <boxGeometry args={[0.82, 1, 0.92]} />
          <meshStandardMaterial
            color={colors[idx]}
            metalness={idx === 0 ? 0.52 : 0.42}
            roughness={0.24}
            envMapIntensity={1.35}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function VaultAllocationScene({
  profile,
  orbitEnabled,
  reducedMotion,
  onContextLost,
}: VaultAllocationSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [5.4, 3.2, 6.6], fov: 32, near: 0.1, far: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
          onContextLost();
        });
      }}
    >
      <TreasuryEnvironment />
      <ambientLight intensity={0.78} color="#F2F4F6" />
      <directionalLight position={[6, 8, 5]} intensity={2.1} color="#FFFFFF" />
      <directionalLight position={[-5, 3, -4]} intensity={0.75} color="#B5C9DD" />

      <AssetPillars
        profile={profile}
        orbitEnabled={orbitEnabled}
        reducedMotion={reducedMotion}
      />

      {orbitEnabled && (
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={4.5}
          maxDistance={12.0}
          maxPolarAngle={Math.PI * 0.48}
          enableDamping
          dampingFactor={0.07}
        />
      )}
    </Canvas>
  );
}
