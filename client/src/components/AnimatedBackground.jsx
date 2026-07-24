import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="animated-bg-container">
      {/* Aurora Gradient Blobs */}
      <div className="aurora-blob blob-1"></div>
      <div className="aurora-blob blob-2"></div>
      <div className="aurora-blob blob-3"></div>
      <div className="aurora-blob blob-4"></div>

      {/* Floating Finance & Geometric Elements */}
      <div className="floating-shape shape-coin-1">₹</div>
      <div className="floating-shape shape-coin-2">₹</div>
      <div className="floating-shape shape-diamond-1"></div>
      <div className="floating-shape shape-diamond-2"></div>
      <div className="floating-shape shape-ring-1"></div>
      <div className="floating-shape shape-bar-1"></div>
      <div className="floating-shape shape-bar-2"></div>

      {/* Subtle Noise / Mesh Overlay Grid */}
      <div className="bg-mesh-overlay"></div>
    </div>
  );
};

export default AnimatedBackground;
