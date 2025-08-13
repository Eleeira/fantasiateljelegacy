export default function LightroomEmbed() {
  return (
    <div
      className="relative overflow-hidden"
      style={{ paddingBottom: "50%", height: 0 }}>
      <iframe
        src="https://lightroom.adobe.com/embed/shares/e0668a444abd49bc8db6a8228e4be0bd/slideshow?background_color=%232D2D2D&color=%23999999"
        frameBorder="0"
        title="Fantasiateljé Lightroom Album - Suomenlinna"
        className="absolute top-0 left-0 w-full h-full"
        loading="lazy"
        allowFullScreen
      ></iframe>
    </div>


      

  );
}