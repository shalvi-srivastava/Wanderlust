mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",
  center: window.coordinates,
  zoom: 10,
});
console.log(coordinates);

const marker = new mapboxgl.Marker({ color: "#ff385c" })
  .setLngLat(window.coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset: 25 }).setHTML(
      "<p>Exact location provided after booking.</p>"
    )
  )

  .addTo(map);
