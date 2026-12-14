import React from "react";
import StatCard from "../components/StatCard.jsx";
import ContainerCard from "../components/ContainerCard.jsx";

export default function HomePage({ containers, assets }) {
  const totalIn = assets.filter((a) => a.status === "in").length;
  const totalOut = assets.filter((a) => a.status === "out").length;

  return (
    <div>
      <h1 style={{ marginBottom: 4 }}>Home</h1>
      <p style={{ color: "var(--text-secondary)", marginTop: 0, marginBottom: "1.5rem" }}>
        Select a container to view and manage its assets.
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: "2rem" }}>
        <StatCard label="Containers" value={containers.length} />
        <StatCard label="Assets in" value={totalIn} />
        <StatCard label="Assets out" value={totalOut} />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
        }}
      >
        {containers.map((c) => {
          const containerAssets = assets.filter((a) => a.containerId === c.id);
          const inCount = containerAssets.filter((a) => a.status === "in").length;
          const outCount = containerAssets.filter((a) => a.status === "out").length;
          return (
            <ContainerCard
              key={c.id}
              container={c}
              assetCount={containerAssets.length}
              inCount={inCount}
              outCount={outCount}
            />
          );
        })}
      </div>
    </div>
  );
}
