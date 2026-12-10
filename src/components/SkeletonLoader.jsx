import React from 'react';

export function SkeletonLoader() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
        backgroundColor: '#000028',
      }}
    >
      {/* Top Dark Navy Bar with Skeleton Placeholders */}
      <div
        style={{
          height: 58,
          backgroundColor: '#000028',
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          gap: 16,
          flexShrink: 0,
        }}
      >
        <div className="skel-pulse" style={{ width: 34, height: 34, borderRadius: '50%' }} />
        <div className="skel-pulse" style={{ width: 124, height: 28, borderRadius: 6 }} />
        <div style={{ flex: 1 }} />
        <div className="skel-pulse" style={{ width: 34, height: 34, borderRadius: '50%' }} />
        <div className="skel-pulse" style={{ width: 34, height: 34, borderRadius: '50%' }} />
      </div>

      {/* Main Content Area Skeleton */}
      <div
        className="skel-pulse"
        style={{
          flex: 1,
          margin: '0 7px',
        }}
      />

      {/* Bottom White Nav Skeleton */}
      <div
        style={{
          height: 58,
          backgroundColor: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '0 10px',
          flexShrink: 0,
        }}
      >
        {[0, 1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className="skel-pulse"
            style={{ width: 34, height: 34, borderRadius: '50%' }}
          />
        ))}
      </div>
    </div>
  );
}
