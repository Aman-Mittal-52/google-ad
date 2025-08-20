import { useEffect, useRef } from "react";

export default function AdUnit({ slot = "8903295407", format = "auto", fullWidthResponsive = true, className = "" }) {
  const adRef = useRef(null);

  useEffect(() => {
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
  }, []);

  const isDev = import.meta.env.MODE !== "production";

  return (
    <div className={className} style={{ margin: "12px 0" }}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-8966030005717625"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
      {isDev && <div className="ad-placeholder">Ad placeholder (dev/unapproved)</div>}
    </div>
  );
}
