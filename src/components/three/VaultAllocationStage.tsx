"use client";

import { Component, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import type { AllocationProfile } from "@/types/finance";
import { useWebGLSupport } from "@/hooks/useDeviceCapabilities";
import { VaultAllocationFallback } from "./VaultAllocationFallback";

const VaultAllocationScene = dynamic(() => import("./VaultAllocationScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-ledger font-mono text-[10px] uppercase tracking-[0.22em] text-slate-blue">
      INITIALIZING CAPITAL VAULT GEOMETRY // WEBGL
    </div>
  ),
});

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

class WebGLErrorBoundary extends Component<BoundaryProps, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface VaultAllocationStageProps {
  profile: AllocationProfile;
  orbitEnabled: boolean;
  force2DChart: boolean;
  reducedMotion: boolean;
}

export function VaultAllocationStage({
  profile,
  orbitEnabled,
  force2DChart,
  reducedMotion,
}: VaultAllocationStageProps) {
  const webglSupported = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

  const fallback = <VaultAllocationFallback profile={profile} />;

  if (force2DChart || !webglSupported || contextLost) {
    return fallback;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <VaultAllocationScene
        profile={profile}
        orbitEnabled={orbitEnabled}
        reducedMotion={reducedMotion}
        onContextLost={() => setContextLost(true)}
      />
    </WebGLErrorBoundary>
  );
}
