import React from "react";

export const BackgroundOrbs = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      data-testid="background-orbs"
    >
      {/* Pearl base wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FDFBF7] via-[#FBF8F2] to-[#F5F0FA]" />

      {/* Lavender orb */}
      <div
        className="orb-1 absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, #E8E0F0 0%, transparent 70%)" }}
      />
      {/* Mint orb */}
      <div
        className="orb-2 absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, #E0F2E9 0%, transparent 70%)" }}
      />
      {/* Peach orb */}
      <div
        className="orb-3 absolute bottom-0 left-1/4 h-[500px] w-[500px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, #FFEAD9 0%, transparent 70%)" }}
      />
      {/* Subtle indigo top accent */}
      <div
        className="orb-1 absolute top-[55%] left-[10%] h-[380px] w-[380px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #DDE0FF 0%, transparent 70%)" }}
      />

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")",
        }}
      />
    </div>
  );
};
