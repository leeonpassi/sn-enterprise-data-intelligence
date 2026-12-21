import React, { useState } from "react";
export default function Special({ input, request }) {
  const [msg, set] = useState("");
  return (
    <>
      <h2>Record relationships</h2>
      {input.rows.map((r) => (
        <p key={r.source}>
          {r.source} → {r.account} → {r.contract} → {r.tier}
        </p>
      ))}
      <h3>Workflow Data Fabric</h3>
      <p>
        Admin diagnostic · Compare one readable Snowflake order with its
        Databricks counterpart. This does not affect entitlement.
      </p>
      <button
        disabled={msg === "Checking…"}
        onClick={async () => {
          set("Checking…");
          try {
            const r = await request({ action: "check_demo_orders" });
            set(
              {
                consistent_sample: "Matching order status",
                different_sample: "Order status differs",
              }[r.status] ||
                "No comparable order available. Verify connectivity, access and matching IDs.",
            );
          } catch {
            set(
              "Unable to read the order sources. Check your session and role.",
            );
          }
        }}
      >
        Check order sources
      </button>
      <p role="status">{msg}</p>
    </>
  );
}
