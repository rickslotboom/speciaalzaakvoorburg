import React, { useState } from "react";

export default function HomeMoederdag() {
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const video = document.getElementById("pannenkoek-video");
    if (video) {
      video.muted = !video.muted;
      setMuted(video.muted);
    }
  };

  return (
    <div className="app-container">
      <header
        className="hero-section"
        style={{
          backgroundImage: "url('/images/speciaalzaak.jpg')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundColor: "#f0eeeb",
        }}
      />


      {/* Section - Twaalfuurtje (alleen afbeelding) */}
      <section className="three-gs-section">
        <div className="three-gs-image single-image-section">
          <img
            src="/images/twaalfuurtje.jpg"
            alt="Twaalfuurtje"
            className="single-feature-image"
          />
        </div>
      </section>


      {/* Section - Pannenkoekmiddag */}
      <section className="three-gs-section">
        <div className="three-gs-content" style={{ position: "relative" }}>
          <video
  id="pannenkoek-video"
  src="/videos/pannenkoekmiddag.mp4"
  autoPlay
  loop
  muted
  playsInline
  style={{ width: "100%", borderRadius: "8px", display: "block" }}
/>
          <button
            onClick={toggleSound}
            style={{
              position: "absolute",
              bottom: "10px",
              right: "10px",
              background: "rgba(0,0,0,0.55)",
              color: "white",
              border: "none",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              fontSize: "18px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            title={muted ? "Geluid aan" : "Geluid uit"}
          >
            {muted ? "🔇" : "🔊"}
          </button>
        </div>
        <div className="three-gs-image">
          <img
            src="/images/pannenkoekmiddag.jpeg"
            alt="pannenkoekmiddag"
            className="single-feature-image"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-content">
          <h3>Bezoek Ons</h3>
          <div className="contact-details">
            <p>Herenstraat 16</p>
            <p>2271 CG Voorburg</p>
            <p>Telefoonnummer Lunchroom: 0703316169</p>
            <p>Telefoonnummer Zorg: 06 81698345</p>
          </div>
          <div className="openingstijden">
            <h4>Openingstijden</h4>
            <p>Dinsdag t/m Zaterdag: 09:00 - 16:00</p>
            <p>Zondag & Maandag: Gesloten</p>
          </div>
        </div>
      </section>
    </div>
  );
}