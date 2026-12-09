/* ==========================================================================
   Site settings — the only file you need to touch to connect real services.
   Leave a value as "" and the site shows a friendly placeholder instead.
   ========================================================================== */
window.SITE_CONFIG = {
  name: "Madara Lazdāne",
  email: "madaralazdane.coach@gmail.com",
  url: "https://www.example.com",        // TODO: final domain (also update sitemap.xml + og:url)

  // Where contact / workshop / interest forms are sent.
  // Works with Formspree (https://formspree.io/f/xxxx), Basin, Getform, etc. — any endpoint accepting POST.
  formEndpoint: "https://formspree.io/f/moewarye",

  // Optional booking link for coaching (Calendly, Cal.com, TidyCal…). If empty, CTAs go to the contact form.
  bookingUrl: "https://cal.com/lazdane-meetup/30min",

  social: {
    linkedin: "",   // TODO
    instagram: ""   // TODO
  }
};
