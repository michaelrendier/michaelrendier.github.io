// nowandthen (PFlickr): the list of then/now pairs.  Edit this file; nothing else needs to change.
// Why a .js file and not .json: a page opened from disk (file://) cannot fetch() a local file, a <script> can.
// Each pair:  id (letters, digits, dashes: used in the link #id) · place · then {src, year, note?} · now {src, year, note?}
//             caption (optional) · alt (optional description of the scene, for screen readers) · ratio "w/h" (optional, default the shape of the 'now' image)
//             trace (optional): path of a transparent PNG drawn over both photos with a check box: the difference, traced by hand.
// Images go in nowandthen/img/ ; keep them web-size (about 1600 px on the long side).  Put the 'then' and 'now' at the SAME crop.
window.PFLICKR = {
  series: "Seattle: Then and Now",
  blurb: "The same places, photographed again from the same angle about twenty years later. Drag the slider across the two pictures.",
  pairs: [
    { id: "placeholder", place: "Placeholder: replace this pair",
      then: { src: "img/placeholder_then.svg", year: "2007" },
      now:  { src: "img/placeholder_now.svg",  year: "2026" },
      caption: "This pair is only here so the slider has something to move. Replace the two images and this text.",
      alt: "Two coloured rectangles standing in for a photograph and its re-photograph.",
      ratio: "3/2" }
  ]
};
