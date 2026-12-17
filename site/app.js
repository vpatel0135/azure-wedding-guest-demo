/* Synthetic portfolio data. No record in this file describes a real person or event.
   V3: the same fictional weekend as the Ops demo (June 10–13, 2027). Times are the
   wedding’s local time (no offset), so every visitor sees the same moments as Ops.
   Venues, seating and photo groups mirror the Ops fixtures; only guest-facing moments are here. */
const guestData = {
 "wedding": {
  "coupleNames": "Anika & Jay",
  "primaryDate": "2027-06-12",
  "hashtag": "#AJEver27",
  "city": "Sample City",
  "sides": [
   {
    "key": "partnerOne",
    "name": "Jay",
    "label": "Jay’s side"
   },
   {
    "key": "partnerTwo",
    "name": "Anika",
    "label": "Anika’s side"
   }
  ]
 },
 "photoGroups": [
  {
   "title": "Group 1 · Couple with both families",
   "names": [
    "Jay",
    "Anika",
    "Sunita Shah",
    "Raj Mehra",
    "Lata Mehra",
    "Vikram Shah"
   ]
  },
  {
   "title": "Group 2 · Wedding party",
   "names": [
    "Rohan Mehta",
    "Kabir Shah",
    "Nikhil Rao",
    "Sameer Joshi",
    "Priya Nair",
    "Meera Joshi",
    "Tara Singh",
    "Isha Patel"
   ]
  },
  {
   "title": "Group 3 · Cousins",
   "names": [
    "Aditya Desai",
    "Karan Desai",
    "Dev Rao",
    "Neel Kapoor",
    "Aarav Shah",
    "Anvi Kapoor",
    "Kiara Desai"
   ]
  },
  {
   "title": "Group 4 · College friends",
   "names": [
    "Jamie Park",
    "Cameron Stone",
    "Morgan Lee",
    "Avery Chen",
    "Jordan Blake"
   ]
  },
  {
   "title": "Group 5 · Family friends",
   "names": [
    "Robin Hart",
    "Sam Hart",
    "Drew Quinn",
    "Skyler Quinn",
    "Kiran Bose",
    "Lakshmi Bose"
   ]
  }
 ],
 "seatingTables": [
  {
   "number": 1,
   "guests": [
    "Alex Morgan",
    "Casey Brooks",
    "Taylor Reed",
    "Riley Lane",
    "Sunita Shah",
    "Raj Mehra",
    "Lata Mehra",
    "Vikram Shah"
   ]
  },
  {
   "number": 2,
   "guests": [
    "Jamie Park",
    "Cameron Stone",
    "Morgan Lee",
    "Avery Chen",
    "Jordan Blake",
    "Quinn Patel",
    "Harper Ellis",
    "Rowan Fox"
   ]
  },
  {
   "number": 3,
   "guests": [
    "Robin Hart",
    "Sam Hart",
    "Drew Quinn",
    "Skyler Quinn",
    "Ananya Iyer",
    "Rahul Iyer",
    "Elena Ruiz",
    "Marco Ruiz"
   ]
  },
  {
   "number": 4,
   "guests": [
    "Farah Ali",
    "Omar Ali",
    "Grace Kim",
    "Daniel Kim",
    "Hannah Weiss",
    "Leo Weiss",
    "Mira Sen",
    "Arun Sen"
   ]
  },
  {
   "number": 5,
   "guests": [
    "Nora Bell",
    "Felix Bell",
    "Chloe Martin",
    "Ethan Martin",
    "Sofia Rossi",
    "Luca Rossi",
    "Ivy Turner",
    "Noah Turner"
   ]
  },
  {
   "number": 6,
   "guests": [
    "Kiran Bose",
    "Lakshmi Bose",
    "Hari Menon",
    "Gita Menon",
    "Suresh Nair",
    "Uma Nair",
    "Deepak Joshi",
    "Rekha Joshi"
   ]
  },
  {
   "number": 7,
   "guests": [
    "Morgan Hayes",
    "Blake Carter",
    "Jess Romero",
    "Theo Grant",
    "Lena Novak",
    "Max Novak",
    "Ada Lin",
    "Ben Lin"
   ]
  },
  {
   "number": 8,
   "guests": [
    "Aarav Shah",
    "Vihaan Shah",
    "Anvi Kapoor",
    "Reyansh Kapoor",
    "Kiara Desai",
    "Ishaan Desai",
    "Saanvi Rao",
    "Arjun Rao"
   ]
  }
 ],
 "venues": [
  {
   "id": "venue_cultural",
   "name": "Cultural Hall",
   "address": "400 Example Road, Sample City, NY 10001",
   "mapLinkable": false,
   "parking": "Free parking lot beside the hall. The side door is step-free.",
   "arrivalNote": "Shoes off for the henna area; there are racks by the door."
  },
  {
   "id": "venue_garden",
   "name": "Garden Pavilion",
   "address": "100 Example Way, Sample City, NY 10001",
   "mapLinkable": false,
   "parking": "Free lot behind the pavilion. Overflow parking on the lawn by the east gate, with attendants from 8 AM.",
   "arrivalNote": "Mostly outdoors under a tent. Paths are paved and step-free."
  },
  {
   "id": "venue_hall",
   "name": "Skyline Hall",
   "address": "200 Example Avenue, Sample City, NY 10001",
   "mapLinkable": false,
   "parking": "Valet at the main entrance, or the Example Avenue garage (validated at the welcome table).",
   "arrivalNote": "Cocktails are in the foyer. The hall doors open at 7:00 PM."
  },
  {
   "id": "venue_hotel",
   "name": "Harbor Hotel",
   "address": "300 Example Plaza, Sample City, NY 10001",
   "mapLinkable": false,
   "parking": "Hotel guests can leave cars in the hotel garage. Shuttles leave from the lobby.",
   "arrivalNote": "Breakfast is in the Harborview Room, off the lobby."
  }
 ],
 "events": [
  {
   "id": "event_mehndi",
   "title": "Mehndi",
   "date": "2027-06-10",
   "startTime": "2027-06-10T18:00:00",
   "endTime": "2027-06-10T21:00:00",
   "venueId": "venue_cultural",
   "lens": null
  },
  {
   "id": "event_vidhi",
   "title": "Vidhi & Pithi",
   "date": "2027-06-11",
   "startTime": "2027-06-11T09:00:00",
   "endTime": "2027-06-11T14:00:00",
   "venueId": "venue_garden",
   "lens": null
  },
  {
   "id": "event_sangeet",
   "title": "Sangeet & Garba",
   "date": "2027-06-11",
   "startTime": "2027-06-11T18:00:00",
   "endTime": "2027-06-11T23:00:00",
   "venueId": "venue_garden",
   "lens": null
  },
  {
   "id": "event_wedding",
   "title": "Wedding Ceremony",
   "date": "2027-06-12",
   "startTime": "2027-06-12T09:00:00",
   "endTime": "2027-06-12T14:00:00",
   "venueId": "venue_garden",
   "lens": null
  },
  {
   "id": "event_reception",
   "title": "Reception",
   "date": "2027-06-12",
   "startTime": "2027-06-12T18:00:00",
   "endTime": "2027-06-12T23:00:00",
   "venueId": "venue_hall",
   "lens": null
  },
  {
   "id": "event_farewell",
   "title": "Farewell Breakfast",
   "date": "2027-06-13",
   "startTime": "2027-06-13T08:00:00",
   "endTime": "2027-06-13T12:30:00",
   "venueId": "venue_hotel",
   "lens": null
  }
 ],
 "timelineItems": [
  {
   "id": "mehndi_arrive",
   "eventId": "event_mehndi",
   "time": "2027-06-10T18:00:00",
   "title": "Guests arrive",
   "guestTitle": "Welcome & chai",
   "rollupParentId": null,
   "sourceTimeLabel": "6:00 PM",
   "guestSubMoments": null,
   "guestNote": "Chai and snacks at the welcome table. Sign up for a henna slot while you’re there."
  },
  {
   "id": "mehndi_begins",
   "eventId": "event_mehndi",
   "time": "2027-06-10T18:15:00",
   "title": "Mehndi begins",
   "guestTitle": "Mehndi begins · meet both families",
   "rollupParentId": null,
   "sourceTimeLabel": "6:15 PM",
   "guestSubMoments": null,
   "guestNote": "Anika’s bridal henna is in the side room. Everyone else can get a small design at the stations."
  },
  {
   "id": "mehndi_dinner",
   "eventId": "event_mehndi",
   "time": "2027-06-10T18:30:00",
   "title": "Dinner service",
   "guestTitle": "Street-food dinner",
   "rollupParentId": null,
   "sourceTimeLabel": "6:30 PM",
   "guestSubMoments": null
  },
  {
   "id": "mehndi_end",
   "eventId": "event_mehndi",
   "time": "2027-06-10T21:00:00",
   "title": "Mehndi ends",
   "guestTitle": "Evening winds down",
   "rollupParentId": null,
   "sourceTimeLabel": "9:00 PM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_arrive",
   "eventId": "event_vidhi",
   "time": "2027-06-11T08:45:00",
   "title": "Guests arrive",
   "guestTitle": "Arrive & settle in",
   "rollupParentId": null,
   "sourceTimeLabel": "8:45 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_breakfast",
   "eventId": "event_vidhi",
   "time": "2027-06-11T09:00:00",
   "title": "Breakfast service",
   "guestTitle": "Breakfast",
   "rollupParentId": null,
   "sourceTimeLabel": "9:00 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_j_ganesh",
   "eventId": "event_vidhi",
   "time": "2027-06-11T09:00:00",
   "title": "Jay’s Side — Ganesh Sthapan, Mandva & Thambli",
   "guestTitle": "Jay’s Side — Ganesh Sthapan, Mandva & Thambli",
   "rollupParentId": null,
   "sourceTimeLabel": "9:00 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_a_ganesh",
   "eventId": "event_vidhi",
   "time": "2027-06-11T09:00:00",
   "title": "Anika’s Side — Ganesh Sthapan, Mandwa Muhurat & Thambli",
   "guestTitle": "Anika’s Side — Ganesh Sthapan, Mandwa Muhurat & Thambli",
   "rollupParentId": null,
   "sourceTimeLabel": "9:00 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_j_mameru",
   "eventId": "event_vidhi",
   "time": "2027-06-11T09:45:00",
   "title": "Jay’s Side — Mameru",
   "guestTitle": "Jay’s Side — Mameru",
   "rollupParentId": null,
   "sourceTimeLabel": "9:45 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_a_pithi",
   "eventId": "event_vidhi",
   "time": "2027-06-11T09:45:00",
   "title": "Anika’s Side — Ceremonial Pithi",
   "guestTitle": "Anika’s Side — Ceremonial Pithi",
   "rollupParentId": null,
   "sourceTimeLabel": "9:45 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_a_grah",
   "eventId": "event_vidhi",
   "time": "2027-06-11T10:05:00",
   "title": "Anika’s Side — Grah Shanti",
   "guestTitle": "Anika’s Side — Grah Shanti",
   "rollupParentId": null,
   "sourceTimeLabel": "10:05 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_j_pithi",
   "eventId": "event_vidhi",
   "time": "2027-06-11T10:15:00",
   "title": "Jay’s Side — Ceremonial Pithi",
   "guestTitle": "Jay’s Side — Ceremonial Pithi",
   "rollupParentId": null,
   "sourceTimeLabel": "10:15 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_j_grah",
   "eventId": "event_vidhi",
   "time": "2027-06-11T10:35:00",
   "title": "Jay’s Side — Grah Shanti",
   "guestTitle": "Jay’s Side — Grah Shanti",
   "rollupParentId": null,
   "sourceTimeLabel": "10:35 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_a_mameru",
   "eventId": "event_vidhi",
   "time": "2027-06-11T11:05:00",
   "title": "Anika’s Side — Mameru",
   "guestTitle": "Anika’s Side — Mameru",
   "rollupParentId": null,
   "sourceTimeLabel": "11:05 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_j_varadh",
   "eventId": "event_vidhi",
   "time": "2027-06-11T11:35:00",
   "title": "Jay’s Side — Varadh",
   "guestTitle": "Jay’s Side — Varadh",
   "rollupParentId": null,
   "sourceTimeLabel": "11:35 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_a_varadh",
   "eventId": "event_vidhi",
   "time": "2027-06-11T11:55:00",
   "title": "Anika’s Side — Varadh",
   "guestTitle": "Anika’s Side — Varadh",
   "rollupParentId": null,
   "sourceTimeLabel": "11:55 AM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_lunch",
   "eventId": "event_vidhi",
   "time": "2027-06-11T12:00:00",
   "title": "Lunch service",
   "guestTitle": "Lunch",
   "rollupParentId": null,
   "sourceTimeLabel": "12:00 PM",
   "guestSubMoments": null
  },
  {
   "id": "vidhi_haldi",
   "eventId": "event_vidhi",
   "time": "2027-06-11T13:00:00",
   "title": "Haldi",
   "guestTitle": "Haldi · wear something you don’t mind turning yellow",
   "rollupParentId": null,
   "sourceTimeLabel": "1:00 PM",
   "guestSubMoments": null,
   "guestNote": "Turmeric paste for the couple. Towels are by the side door."
  },
  {
   "id": "sangeet_doors",
   "eventId": "event_sangeet",
   "time": "2027-06-11T18:00:00",
   "title": "Guest arrival",
   "guestTitle": "Doors open",
   "rollupParentId": null,
   "sourceTimeLabel": "6:00 PM",
   "guestSubMoments": null
  },
  {
   "id": "sangeet_dinner",
   "eventId": "event_sangeet",
   "time": "2027-06-11T18:15:00",
   "title": "Dinner stations start",
   "guestTitle": "Dinner stations open",
   "rollupParentId": null,
   "sourceTimeLabel": "6:15 PM",
   "guestSubMoments": null
  },
  {
   "id": "sangeet_entrance",
   "eventId": "event_sangeet",
   "time": "2027-06-11T18:30:00",
   "title": "Anika & Jay entrance",
   "guestTitle": "Anika & Jay arrive",
   "rollupParentId": null,
   "sourceTimeLabel": "6:30 PM",
   "guestSubMoments": null
  },
  {
   "id": "sangeet_aarti",
   "eventId": "event_sangeet",
   "time": "2027-06-11T18:50:00",
   "title": "Mataji Aarti",
   "guestTitle": "Mataji Aarti",
   "rollupParentId": null,
   "sourceTimeLabel": "6:50 PM",
   "guestSubMoments": null
  },
  {
   "id": "sangeet_program",
   "eventId": "event_sangeet",
   "time": "2027-06-11T19:00:00",
   "title": "Sangeet program",
   "guestTitle": "Sangeet performances",
   "rollupParentId": null,
   "sourceTimeLabel": "7:00 PM",
   "guestSubMoments": [
    "Family performances",
    "Friends’ showcase",
    "Toasts",
    "A skit"
   ],
   "guestNote": "Family and friends perform for the couple. About an hour."
  },
  {
   "id": "sangeet_garba",
   "eventId": "event_sangeet",
   "time": "2027-06-11T20:35:00",
   "title": "Garba",
   "guestTitle": "Garba · everyone in the circle",
   "rollupParentId": null,
   "sourceTimeLabel": "8:35 PM",
   "guestSubMoments": null,
   "guestNote": "No experience needed. Follow the person in front of you."
  },
  {
   "id": "sangeet_dance",
   "eventId": "event_sangeet",
   "time": "2027-06-11T22:05:00",
   "title": "Open dance floor",
   "guestTitle": "Open dance floor",
   "rollupParentId": null,
   "sourceTimeLabel": "10:05 PM",
   "guestSubMoments": null
  },
  {
   "id": "wedding_breakfast",
   "eventId": "event_wedding",
   "time": "2027-06-12T08:30:00",
   "title": "Breakfast service",
   "guestTitle": "Breakfast",
   "rollupParentId": null,
   "sourceTimeLabel": "8:30 AM",
   "guestSubMoments": null
  },
  {
   "id": "wedding_baraat",
   "eventId": "event_wedding",
   "time": "2027-06-12T09:00:00",
   "title": "Baraat starts",
   "guestTitle": "Baraat · dance in with the groom",
   "rollupParentId": null,
   "sourceTimeLabel": "9:00 AM",
   "guestSubMoments": null,
   "guestNote": "Jay arrives with music and dancing. Join in along the pavilion drive."
  },
  {
   "id": "wedding_milni",
   "eventId": "event_wedding",
   "time": "2027-06-12T09:45:00",
   "title": "Welcome rituals at door",
   "guestTitle": "Milni · welcome at the door",
   "rollupParentId": null,
   "sourceTimeLabel": "9:45 AM",
   "guestSubMoments": null,
   "guestNote": "The two families greet each other with garlands."
  },
  {
   "id": "wedding_ceremony",
   "eventId": "event_wedding",
   "time": "2027-06-12T10:00:00",
   "title": "Wedding ceremony",
   "guestTitle": "Wedding ceremony",
   "rollupParentId": null,
   "sourceTimeLabel": "10:00 AM",
   "guestSubMoments": [
    "Groom’s entrance",
    "Wedding party",
    "Bride’s entrance",
    "Mangal pheras"
   ],
   "guestNote": "Open the ceremony guide to follow each ritual."
  },
  {
   "id": "wedding_lunch",
   "eventId": "event_wedding",
   "time": "2027-06-12T12:00:00",
   "title": "Lunch service / group pictures",
   "guestTitle": "Lunch & group photos",
   "rollupParentId": null,
   "sourceTimeLabel": "12:00 PM",
   "guestSubMoments": null,
   "guestNote": "Photo groups are called by number. Lunch is in the garden."
  },
  {
   "id": "wedding_vidai",
   "eventId": "event_wedding",
   "time": "2027-06-12T13:30:00",
   "title": "Vidai",
   "guestTitle": "Vidai · farewell to the bride",
   "rollupParentId": null,
   "sourceTimeLabel": "1:30 PM",
   "guestSubMoments": null,
   "guestNote": "An emotional goodbye as Anika leaves with Jay. Bring tissues."
  },
  {
   "id": "reception_cocktails",
   "eventId": "event_reception",
   "time": "2027-06-12T18:00:00",
   "title": "Cocktail hour",
   "guestTitle": "Cocktail hour",
   "rollupParentId": null,
   "sourceTimeLabel": "6:00 PM",
   "guestSubMoments": null,
   "guestNote": "Drinks and appetizers in the foyer. The hall doors open at 7:00 PM."
  },
  {
   "id": "reception_seating",
   "eventId": "event_reception",
   "time": "2027-06-12T19:00:00",
   "title": "Guests begin to be seated",
   "guestTitle": "Find your table",
   "rollupParentId": null,
   "sourceTimeLabel": "7:00 PM",
   "guestSubMoments": null,
   "guestNote": "Escort cards are by the hall doors, or search your name in the app."
  },
  {
   "id": "reception_entrances",
   "eventId": "event_reception",
   "time": "2027-06-12T19:35:00",
   "title": "Entrances",
   "guestTitle": "Grand entrances",
   "rollupParentId": null,
   "sourceTimeLabel": "7:35 PM",
   "guestSubMoments": null,
   "guestNote": "The families and wedding party walk in, then Anika & Jay."
  },
  {
   "id": "reception_first_dance",
   "eventId": "event_reception",
   "time": "2027-06-12T20:00:00",
   "title": "First dance",
   "guestTitle": "Anika & Jay’s first dance",
   "rollupParentId": null,
   "sourceTimeLabel": "8:00 PM",
   "guestSubMoments": null,
   "guestNote": "Please stay seated so everyone can see."
  },
  {
   "id": "reception_cake",
   "eventId": "event_reception",
   "time": "2027-06-12T20:05:00",
   "title": "Cake cutting",
   "guestTitle": "Cake cutting",
   "rollupParentId": null,
   "sourceTimeLabel": "8:05 PM",
   "guestSubMoments": null,
   "guestNote": "Cake is served with dessert after dinner."
  },
  {
   "id": "reception_toasts",
   "eventId": "event_reception",
   "time": "2027-06-12T20:15:00",
   "title": "Toasts & family dances",
   "guestTitle": "Toasts & family dances",
   "rollupParentId": null,
   "sourceTimeLabel": "8:15 PM",
   "guestSubMoments": null,
   "guestNote": "Rohan, Meera and both fathers say a few words."
  },
  {
   "id": "reception_dance",
   "eventId": "event_reception",
   "time": "2027-06-12T21:05:00",
   "title": "Dance floor open",
   "guestTitle": "Dance floor opens",
   "rollupParentId": null,
   "sourceTimeLabel": "9:05 PM",
   "guestSubMoments": null,
   "guestNote": "The DJ takes requests until 10:45 PM."
  },
  {
   "id": "reception_dinner",
   "eventId": "event_reception",
   "time": "2027-06-12T21:30:00",
   "title": "Dinner service",
   "guestTitle": "Dinner is served",
   "rollupParentId": null,
   "sourceTimeLabel": "9:30 PM",
   "guestSubMoments": null,
   "guestNote": "Tables are called to the buffet one at a time."
  },
  {
   "id": "farewell_breakfast",
   "eventId": "event_farewell",
   "time": "2027-06-13T08:00:00",
   "title": "Farewell breakfast",
   "guestTitle": "Farewell breakfast",
   "rollupParentId": null,
   "sourceTimeLabel": "8:00 AM",
   "guestSubMoments": null,
   "guestNote": "Hotel guests only. Checkout is at 11:00 AM."
  },
  {
   "id": "farewell_checkout",
   "eventId": "event_farewell",
   "time": "2027-06-13T11:00:00",
   "title": "Guest departures / hotel checkout",
   "guestTitle": "Checkout & goodbyes",
   "rollupParentId": null,
   "sourceTimeLabel": "11:00 AM",
   "guestSubMoments": null,
   "guestNote": "Airport shuttles leave the lobby at 11:15 AM and 12:30 PM."
  }
 ],
 "transportation": [
  {
   "id": "shuttle_reception",
   "eventId": "event_reception",
   "pickupVenueId": "venue_hotel",
   "destinationVenueId": "venue_hall",
   "departureTime": "2027-06-12T17:30:00",
   "arrivalTime": "2027-06-12T17:50:00",
   "guestInstructions": "Shuttle loop from the hotel lobby every 15 minutes, 5:30–6:30 PM.",
   "lifecycle": "confirmed"
  }
 ]
};


/* ==========================================================================
   OUR WEDDING — GUEST APPLICATION (standalone build)
   ==========================================================================
   This is the ENTIRE client-side logic for the public Guest site. It is a
   separate, self-contained application — not a mode inside the private
   planning application. It never references the private application's own
   full in-memory dataset or its seed of authored planning work, never
   contains its access code, and contains none of its operational
   rendering code (the internal dashboard, task/decision/note management,
   the advanced-tools surface, detail drawers, etc.) — that code simply
   does not exist in this file, so there is nothing here that could leak it.

   It reads exactly one data source: `guestData`, defined in
   demo-data.js immediately before this application code in the generated
   site/app.js bundle. The demo data is an explicit synthetic dataset. If a
   function below doesn't read a field, that field does not need to be part
   of the public demo data.

   Most of the query-layer functions here (guestEvents, guestTimeline,
   timelineQuery, rollup helpers, phase/date helpers, transportation
   filtering) are intentionally near-identical to the equivalent functions
   in the Wedding Team app's app.js — same names, same logic — because they
   were always the "guest read layer" of one shared design, and keeping the
   logic identical is what makes it possible to verify by inspection that
   this file behaves exactly like the guest experience already did inside
   the combined prototype. The difference is what they read (guestData,
   already pre-filtered and field-stripped at build time) and what code
   surrounds them (nothing operational).
   ========================================================================== */
(function(){
"use strict";

/* ---------------------------- Constants ---------------------------- */
const ICONS = {
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>',
  mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.4"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'
};

/* Public synthetic demo. Preserve real-time selection across reloads
   and ignore stale clocks from the earlier fictional weekend. */
const LS_KEYS = { SIM_DATE: "wos_guest_v3_sim_date" };
/* Preset "jump to" moments for the guest demo clock — one representative,
   comfortably-inside-the-window timestamp per event (mirrors the ops
   Wedding Team app's own demo-clock presets for Mehndi/Vidhi/Sangeet/
   Wedding; Reception and Farewell are guest-specific additions since the
   guest site has no finer ops-only sub-moments like Photo Groups or
   Reception Seating to jump to separately). Format matches
   <input type="datetime-local"> (no seconds), same as team-app.js. */
/* V2: one list of named moments shared, value for value, with the Ops demo
   clock, so the same instant can be opened from either side of the wedding. */
const GUEST_DEMO_PRESETS = [
  {value: "2027-05-27T12:00", label: "Two weeks before", group: "Before"},
  {value: "2027-06-10T18:20", label: "Mehndi welcome", group: "Thu"},
  {value: "2027-06-11T09:50", label: "Vidhi · two sides", group: "Fri"},
  {value: "2027-06-11T13:05", label: "Haldi", group: "Fri"},
  {value: "2027-06-11T19:10", label: "Sangeet performances", group: "Fri"},
  {value: "2027-06-12T09:10", label: "Baraat", group: "Sat"},
  {value: "2027-06-12T10:20", label: "Wedding ceremony", group: "Sat"},
  {value: "2027-06-12T18:05", label: "Cocktail hour", group: "Sat"},
  {value: "2027-06-12T20:02", label: "First dance", group: "Sat"},
  {value: "2027-06-13T08:30", label: "Farewell breakfast", group: "Sun"},
  {value: "2027-06-14T12:00", label: "After the wedding", group: "After"}
];
// Both public installations open at the same moment as Ops. ?demo=0 opts out.
function isPreviewMode(){
  return new URLSearchParams(location.search).get("demo") !== "0";
}

/* ---------------------------- State ---------------------------- */
const state = {
  guestView: "home",          // home | timeline
  guestScheduleEventId: null, // null = event picker; an event id = that event's schedule
  programOpen: false,         // V3: the full program on Home, once opened, stays open for the visit
  homeDay: null,              // null = the default program day; "all" or a YYYY-MM-DD day being explored
  keepScroll: false,          // true while swapping days in place, so the page does not jump
  simDate: null
};

const data = guestData; // guestData is defined in guest-data.generated.js, loaded just before this file

function loadPersisted(){
  /* Explicit opt-out (?demo=0): always real time, full stop — never
     even consult localStorage, so no stored preview state can leak. */
  if(!isPreviewMode()){ state.simDate = null; return; }
  /* Preview mode: restore whatever simulated time (if any) was last
     applied, so navigating Home/Schedule — or reloading — within the same
     browser keeps showing the same moment until Real Time is pressed. */
  try{
    /* ?demo=1&at=2027-06-12T18:05 opens a named moment directly (the Ops
       demo accepts the same parameter), and is remembered like a preset. */
    const at = new URLSearchParams(location.search).get("at");
    const atDate = at && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(at) ? new Date(at) : null;
    if(atDate && !Number.isNaN(atDate.getTime())){
      state.simDate = atDate;
      localStorage.setItem(LS_KEYS.SIM_DATE, atDate.toISOString());
      return;
    }
    const simIso = localStorage.getItem(LS_KEYS.SIM_DATE) ?? "2027-06-12T18:05:00";
    state.simDate = (simIso && !Number.isNaN(new Date(simIso).getTime())) ? new Date(simIso) : null;
  }catch(e){ state.simDate = null; }
}

/* ---------------------------- Utils ---------------------------- */
function now(){ return state.simDate ? state.simDate : new Date(); }
function isDemoClock(){ return !!state.simDate; }
function byId(arr, id){ return arr.find(x=>x.id===id); }
function ev(id){ return byId(data.events, id); }
function tlItem(id){ return byId(data.timelineItems, id); }
function venueOf(id){ return byId(data.venues, id); }

function fmtDate(d, opts){
  const date = (d instanceof Date) ? d : new Date(d);
  return date.toLocaleDateString('en-US', opts || {month:'short', day:'numeric'});
}
function fmtTime(d){
  const date = (d instanceof Date) ? d : new Date(d);
  return date.toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit', hour12:true});
}
/* GUEST MAIN-POINT TIMELINE correction (2026-08-22): a public highlight
   sourced from the Sheet carries its exact authored time text
   (sourceTimeLabel — a single time like "6:00 PM," or a range like
   "10:30:00 - 12:30:00 AM"). team-app.js shows that text verbatim; the
   guest site instead runs it through normalizeTimeLabel() first (see
   below) so a raw Sheet artifact like "12:00:00 PM - 2:00:00 PM" never
   reaches a guest as-is. Every other public timeline item (none of which
   carry sourceTimeLabel) falls back to fmtTime() as before, which never
   includes seconds. */
function displayTimeLabel(item){
  return item.sourceTimeLabel != null ? normalizeTimeLabel(item.sourceTimeLabel) : fmtTime(item.time);
}
/* RESPONSIVE / TIME NORMALIZATION sweep (2026-08-29): sourceTimeLabel is
   hand-authored Sheet text and is not always clean — seconds sometimes
   survive ("12:00:00 PM - 2:00:00 PM"), a leading zero sometimes survives
   ("01:00:00"), and the AM/PM marker is sometimes only given on one side
   of a range ("01:00:00 - 2:00:00 PM"). Guests should never see any of
   that — only "12:00 PM – 2:00 PM" / "1:00 PM – 2:00 PM" style output:
   hour/minute/AM-PM preserved, seconds dropped, en dash between range
   ends. A single time (no range) is normalized the same way. Anything
   that doesn't parse as a recognizable time or time range (should not
   happen with well-formed Sheet data) is returned unchanged rather than
   risk mangling it. */
function normalizeTimeLabel(raw){
  if(typeof raw === "number" && Number.isFinite(raw)) {
    const minutes = Math.floor(((raw % 1 + 1) % 1) * 1440 + 1e-7);
    return `${Math.floor(minutes / 60) % 12 || 12}:${String(minutes % 60).padStart(2,"0")} ${minutes < 720 ? "AM" : "PM"}`;
  }
  if(typeof raw !== "string") return raw;
  const TIME_RE = /^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?\s*([AaPp][Mm])?$/;
  const parseToken = (tok) => {
    const m = tok.trim().match(TIME_RE);
    if(!m || Number(m[1]) > 23 || Number(m[2]) > 59) return null;
    return {hour: parseInt(m[1], 10), minute: m[2], meridiem: m[3] ? m[3].toUpperCase() : null};
  };
  /* Minutes since midnight under an assumed meridiem — comparisons below
     use full minute precision, not just the hour. */
  const toMin = (t, meridiem) => ((t.hour % 12) + (meridiem === "PM" ? 12 : 0)) * 60 + parseInt(t.minute, 10);
  const fmt = (t) => `${t.hour % 12 || 12}:${t.minute} ${t.meridiem}`;
  const rangeMatch = raw.match(/^\s*(.+?)\s*[-\u2013\u2014]\s*(.+?)\s*$/);
  if(rangeMatch){
    const start = parseToken(rangeMatch[1]);
    const end = parseToken(rangeMatch[2]);
    if(start && end){
      /* When only one side carries AM/PM, first try giving the bare side
         the same meridiem; if that would make the range run backwards,
         the authored intent must be the other meridiem — which also
         handles cross-midnight ranges naturally ("10:30 - 12:30 AM"
         means 10:30 PM – 12:30 AM: same-meridiem reads backwards, so
         the start flips to PM; "11:00 PM - 1:00" flips the end to AM). */
      if(!start.meridiem && end.meridiem){
        const same = end.meridiem, other = same === "AM" ? "PM" : "AM";
        start.meridiem = toMin(start, same) <= toMin(end, end.meridiem) ? same : other;
      } else if(!end.meridiem && start.meridiem){
        const same = start.meridiem, other = same === "AM" ? "PM" : "AM";
        end.meridiem = toMin(end, same) >= toMin(start, start.meridiem) ? same : other;
      }
      if(!start.meridiem && !end.meridiem) {
        start.meridiem = start.hour < 12 ? "AM" : "PM";
        end.meridiem = end.hour < 12 ? "AM" : "PM";
      }
      if(start.meridiem && end.meridiem) return `${fmt(start)} \u2013 ${fmt(end)}`;
    }
  }
  const single = parseToken(raw);
  if(single){
    single.meridiem ||= single.hour < 12 ? "AM" : "PM";
    return fmt(single);
  }
  // Preserve explanatory text while removing embedded clock seconds.
  return raw.replace(/\b(\d{1,2}):(\d{2}):\d{2}(?:\.\d+)?/g, "$1:$2");
}
function esc(s){
  return String(s==null?"":s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function isSameDay(dateA, dateB){
  return dateA.getFullYear()===dateB.getFullYear() && dateA.getMonth()===dateB.getMonth() && dateA.getDate()===dateB.getDate();
}
let toastTimer = null;
function toast(msg){
  const el = document.getElementById("toast");
  if(!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.remove("show"), 2600);
}

function itemsForEvent(eventId){
  return data.timelineItems.filter(t=>t.eventId===eventId).sort((a,b)=>new Date(a.time)-new Date(b.time));
}
function allItemsSorted(){
  return data.timelineItems
    .map((it, i) => ({it, i}))
    .sort((a,b)=> (new Date(a.it.time) - new Date(b.it.time)) || (a.i - b.i))
    .map(x => x.it);
}

/* ============================================================
   TIMELINE — the same public-only read layer the combined app used
   (timelineQuery/rollup helpers), operating over a dataset that is
   ALREADY public-only by construction (guest-data.generated.js never
   includes an internal/ops-audience timeline item at all). The rollup
   guard below is kept for correctness/forward-compatibility even though
   no record in the current dataset exercises it.
   ============================================================ */
function rollupParentOf(item){
  if(!item || !item.rollupParentId) return null;
  const p = tlItem(item.rollupParentId);
  if(!p || p.rollupParentId) return null;
  return p;
}
function childrenOf(itemId){
  const parent = tlItem(itemId);
  if(!parent || parent.rollupParentId) return [];
  return allItemsSorted().filter(x=>x.rollupParentId === itemId);
}
function displayTitle(item){
  return item.guestTitle || item.title;
}
function endTimeOf(item){
  const start = new Date(item.time).getTime();
  const sorted = allItemsSorted();
  const idx = sorted.findIndex(x=>x.id===item.id);
  const nextInEvent = sorted.slice(idx+1).find(x=>x.eventId===item.eventId);
  if(nextInEvent) return new Date(nextInEvent.time).getTime();
  const parentEvent = ev(item.eventId);
  if(parentEvent) return new Date(parentEvent.endTime).getTime();
  return start + 20*60000;
}
function spanEndOf(item){
  const kids = childrenOf(item.id);
  if(!kids.length) return endTimeOf(item);
  return Math.max(endTimeOf(item), endTimeOf(kids[kids.length-1]));
}
function dayKeyOf(item){
  const e = ev(item.eventId);
  return (e && e.date) ? e.date : String(item.time).slice(0,10);
}
function deriveDayGroups(){
  const byDay = new Map();
  data.events.forEach(e=>{
    if(!e.date) return;
    if(!byDay.has(e.date)) byDay.set(e.date, []);
    byDay.get(e.date).push(e);
  });
  const days = [...byDay.keys()].sort();
  return days.map(d=>{
    const evs = byDay.get(d).sort((a,b)=>new Date(a.startTime)-new Date(b.startTime));
    const dayLabel = fmtDate(d+"T12:00:00", {month:'short', day:'numeric'});
    return { id:d, label:`${dayLabel} · ${evs.map(e=>e.title).join(" & ")}`, shortLabel:dayLabel, events:evs };
  });
}
function weddingWeekBounds(){
  const dates = data.events.map(e=>e.date).filter(Boolean).sort();
  const fallback = data.wedding.primaryDate;
  return { start: dates[0] || fallback, end: dates[dates.length-1] || fallback };
}
function timelineQuery(opts){
  const o = opts || {};
  let items = allItemsSorted();
  if(o.eventId) items = items.filter(it=>it.eventId === o.eventId);
  if(o.rollup) items = items.filter(it=>!rollupParentOf(it));
  return items;
}

/* VENUE AND TIMELINE DATA RESET milestone (2026-08-21): this used to
   filter out any event with zero timeline items — which, with
   data.timelineItems now empty by design, hid every single event from
   the guest site permanently. Events are their own real thing (title,
   date, venue, dress code) independent of whether a detailed moment-by-
   moment schedule has been authored under them yet; requirement 5 is
   explicit that events must stay visible even with no timeline. This
   function is now a plain sorted list of every event — nothing is
   gated on timeline-item presence anymore. */
function guestEvents(){
  return [...data.events]
    .sort((a,b)=>new Date(a.startTime)-new Date(b.startTime));
}
function guestTimeline(){ return timelineQuery({rollup:true}); }
function guestTimelineForEvent(eventId){ return guestTimeline().filter(it=>it.eventId===eventId); }
function guestCurrentItem(){
  const t = now().getTime();
  return guestTimeline().find(it=>{
    const start = new Date(it.time).getTime();
    const event = ev(it.eventId);
    return event && t >= new Date(event.startTime).getTime() && t < new Date(event.endTime).getTime() && t >= start && t < spanEndOf(it);
  }) || null;
}
function guestUpcomingItem(){
  const t = now().getTime();
  return guestTimeline().find(it => {
    const event = ev(it.eventId), start = new Date(it.time).getTime();
    return event && start > t && start >= new Date(event.startTime).getTime() && start < new Date(event.endTime).getTime();
  }) || null;
}
function guestLiveEvent(){
  const t = now().getTime();
  return guestEvents().find(e=>{
    const start = new Date(e.startTime).getTime();
    const end = new Date(e.endTime).getTime();
    return t >= start && t < end;
  }) || null;
}
function guestLiveEventId(){
  const cur = guestCurrentItem();
  if(cur) return cur.eventId;
  const liveEvent = guestLiveEvent();
  return liveEvent ? liveEvent.id : null;
}
/* EVENT PHOTO CAMERA: no generic fallback. A camera link is eligible only
   for the one event that is live and only when its checked-in URL is https.
   This intentionally requires a user tap—automatic popups/redirects are
   blocked inconsistently on mobile and are disorienting to a first-time
   guest. Once opened, the external Lens experience owns its own camera and
   lock-screen/live-notification behavior. */
function guestPhotoLinkForEvent(eventId){
  const event = ev(eventId);
  const config = event && event.lens;
  if(!config || typeof config.url !== "string" || !/^https:\/\//i.test(config.url)) return null;
  return config;
}
function guestDayGroups(){
  const ids = new Set(guestEvents().map(e=>e.id));
  return deriveDayGroups()
    .map(d => ({...d, events: d.events.filter(e=>ids.has(e.id))}))
    .filter(d => d.events.length);
}

/* Event atmosphere changes only the visual tokens. Navigation, spacing,
   controls, and content structure stay identical so first-time guests never
   have to relearn the site as the celebration moves between events. */
function guestThemeEvent(){
  if(state.guestView === "timeline" && state.guestScheduleEventId){
    const selected = ev(state.guestScheduleEventId);
    if(selected) return selected;
  }
  return guestRelevantEvent();
}
/* COUNTDOWN THEME milestone (2026-08-30): before the very first
   celebration begins, guest Home used to inherit Mehndi's own green
   theme purely because guestRelevantEvent()'s planning-phase fallback is
   events[0] (the earliest event — Mehndi). This gives that pre-event
   state its own neutral champagne/ivory identity instead, WITHOUT
   touching guestThemeEvent()/guestRelevantEvent() themselves (still used
   exactly as before once an explicit schedule selection, or an actual
   live event, applies) — opening Mehndi's own schedule page, or Mehndi
   actually being live, both still take precedence and show green,
   unchanged. Driven by the shared now() against the earliest real event
   start in data.events, same pattern as the pre-event camera card. */
function guestThemeClass(){
  const explicitlySelected = state.guestView === "timeline" && state.guestScheduleEventId && ev(state.guestScheduleEventId);
  const earliestEvent = guestEvents()[0];
  if(!explicitlySelected && !guestLiveEvent() && earliestEvent && now() < new Date(earliestEvent.startTime)){
    return "guest-theme-countdown";
  }
  const event = guestThemeEvent();
  return event ? `guest-theme-${event.id.replace(/^event_/, "")}` : "guest-theme-default";
}
function applyGuestTheme(){
  const app = document.querySelector(".guest-app");
  if(!app) return;
  [...app.classList].filter(name=>name.startsWith("guest-theme-")).forEach(name=>app.classList.remove(name));
  app.classList.add(guestThemeClass());
}

function getPhase(){
  const t = now();
  const bounds = weddingWeekBounds();
  const weekStart = new Date(bounds.start+"T00:00:00");
  const weekEnd = new Date(bounds.end+"T23:59:59");
  if(t < weekStart) return "planning";
  if(t > weekEnd) return "post";
  return "week";
}
function daysUntil(targetIso){
  const t = now();
  const target = new Date(targetIso+"T00:00:00");
  const ms = target - new Date(t.getFullYear(), t.getMonth(), t.getDate());
  return Math.round(ms / 86400000);
}

/* ---- Transportation: guest gate only (confirmed + public), matching the
   Team app's guestFacingTransportation() exactly — kept here for parity
   even though guestData.transportation is already pre-filtered to this
   same gate at build time (defense in depth, zero-cost given how small
   the array is). ---- */
function allTransportation(){ return data.transportation || []; }
function isGuestFacingTransportation(t){ return t.lifecycle === "confirmed"; }
function guestFacingTransportation(eventId){
  return allTransportation()
    .filter(isGuestFacingTransportation)
    .filter(t=>!eventId || t.eventId === eventId)
    .sort((a,b)=>new Date(a.departureTime)-new Date(b.departureTime));
}
function transportationLabel(t){
  const pickup = venueOf(t.pickupVenueId)?.name || "Pickup TBD";
  const dest = venueOf(t.destinationVenueId)?.name || "Destination TBD";
  return `${pickup} → ${dest}`;
}

function venueHasUsableAddress(venue){
  return !!(venue && venue.address && venue.mapLinkable !== false);
}

/* Same shape team-app.js's localDateTimeValue() uses for its own
   <input type="datetime-local"> value — local (not UTC) Y-M-DTH:M. */
function localDateTimeValue(value){
  const d = new Date(value);
  const pad = n=>String(n).padStart(2,"0");
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
/* GUEST DEMO CLOCK (2026-08-29): a compact, collapsed-by-default control —
   a native <details>/<summary> disclosure needs no open/close JS and stays
   keyboard/mobile accessible for free, exactly like team-app.js's own
   demo-clock-control and this build's own guest-moment-detail pattern.
   Only ever rendered when isPreviewMode() is true (see renderGuestShell()
   below); an ordinary guest's page never contains this markup at all. The
   summary row doubles as the "Demo" badge requirement: while a simulated
   time is active it shows "Demo · <date>, <time>" (and the <details> stays
   open); on Real Time it collapses back to a plain "Preview Clock" label. */
// Home Screen installation remains a guest choice; never block the schedule.
let installBannerDismissed = false;
function isGuestStandalone(){
  return navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
}
function guestInstallBannerHtml(){
  const isAppleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(navigator.userAgent);
  if((!isAppleMobile && !isAndroid) || isGuestStandalone() || installBannerDismissed) return "";
  try { if(localStorage.getItem('wedding_guest_install_dismissed') === '1') return ""; } catch(e) {}
  return `<aside class="guest-install-banner" aria-label="Save to Home Screen">
    <div><details><summary><span class="guest-install-glint" aria-hidden="true">↓</span> Save to Home Screen <span class="guest-install-chevron" aria-hidden="true">⌄</span></summary>
        ${isAndroid ? `<ol><li>Open this website in Chrome. If you scanned the QR code in another app, open its menu and choose to open in Chrome first.</li><li>Tap the three-dot menu, then <strong>Add to Home screen</strong> or <strong>Install and create shortcut</strong>.</li><li>Choose <strong>Install</strong> if offered, or <strong>Create shortcut</strong>, then confirm <strong>Add</strong>.</li></ol><p>A shortcut may open in Chrome rather than a separate app window. You can dismiss this suggestion after adding it.</p>` : `<ol><li>Open this website in Safari.</li><li>Tap Share (the square with an upward arrow). It may be inside the More menu.</li><li>Choose <strong>Add to Home Screen</strong>. If shown, leave <strong>Open as Web App</strong> on, then tap <strong>Add</strong>.</li></ol>`}
        <p>No download or account needed. You can keep browsing without adding it.</p>
      </details>
    </div>
    <button class="guest-install-dismiss" type="button" data-dismiss-install aria-label="Dismiss save app suggestion">×</button>
  </aside>`;
}
function guestRelevantEvent(){
  const phase = getPhase();
  const events = guestEvents();
  if(!events.length) return null;
  if(phase === "week"){
    const cur = guestCurrentItem();
    if(cur) return ev(cur.eventId);
    const liveEvent = guestLiveEvent();
    if(liveEvent) return liveEvent;
    const up = guestUpcomingItem();
    if(up) return ev(up.eventId);
    /* VENUE AND TIMELINE DATA RESET milestone (2026-08-21): with zero
       timeline items, guestUpcomingItem() is always null, so this used to
       fall straight to the LAST event on the books any time nothing was
       currently live — wrong mid-week, before anything has started, or
       between two events. Event-level start time is a real, non-fabricated
       fact, so it's the correct fallback for "what's next" once the
       timeline-item-based answer isn't available. */
    const upcomingEvent = events.find(e=>new Date(e.startTime).getTime() > now().getTime());
    if(upcomingEvent) return upcomingEvent;
    return events[events.length-1];
  }
  if(phase === "planning") return events[0];
  return events[events.length-1];
}

/* VIDHI TWO-SIDE EXPERIENCE (guest): mirrors the ops-side computation in
   team-app.js exactly — same side-detection rule (title starts with
   "Partner One"/"Partner Two"), same derived merge point (first item after the last
   side-tagged item, never a hardcoded title) — but run over this app's
   own already-guest-filtered item list (guestData ships only
   audience:"public" timeline items to begin with), so a guest never sees
   anything beyond what Show-to-Guest already allows. event_vidhi is the
   one fixed id, the same way this file already keys specific behavior off
   specific event ids elsewhere (e.g. guestPhotoLinkForEvent). */
const VIDHI_EVENT_ID = "event_vidhi";
/* MEHNDI HAS NO LENSE LINK YET: mirrors team-app.js's own MEHNDI_EVENT_ID
   override exactly — photo sharing starts at Vidhi, so the four other
   photo events (Vidhi/Pithi, Sangeet, Wedding Ceremony, Reception) keep
   the working TEST Lense link while Mehndi always renders a disabled
   state instead, event-id-driven rather than a hardcoded time check. */
const MEHNDI_EVENT_ID = "event_mehndi";
/* V2: side names come from the data ("Jay’s Side — …", "Anika’s Side — …"),
   the same titles the Ops run of show uses. "Partner One/Two" still work. */
function weddingSides(){
  const s = (data.wedding && data.wedding.sides) || [];
  return s.length === 2 ? s : [{key:"partnerOne", name:"Partner One", label:"Partner One’s side"},{key:"partnerTwo", name:"Partner Two", label:"Partner Two’s side"}];
}
function sideLabel(key){ const s = weddingSides().find(x=>x.key===key); return s ? s.label : ""; }
function vidhiSideOf(item){
  const title = (item && item.title || "").trim().toLowerCase();
  if(/^partner one/.test(title)) return "partnerOne";
  if(/^partner two/.test(title)) return "partnerTwo";
  const hit = weddingSides().find(s=>title.startsWith(s.name.toLowerCase()+"’s side") || title.startsWith(s.name.toLowerCase()+"'s side"));
  return hit ? hit.key : null;
}
function vidhiMergeItem(sortedItems){
  let lastSideTime = null;
  sortedItems.forEach(it=>{
    if(!vidhiSideOf(it)) return;
    const tm = new Date(it.time).getTime();
    if(lastSideTime === null || tm > lastSideTime) lastSideTime = tm;
  });
  if(lastSideTime === null) return null;
  return sortedItems.find(it => new Date(it.time).getTime() > lastSideTime) || null;
}
function vidhiSideStatus(sortedItems, side, mergeItem, nowMs){
  const sideItems = sortedItems.filter(it=>vidhiSideOf(it)===side);
  let current = null, next = null;
  for(const it of sideItems){
    const tm = new Date(it.time).getTime();
    if(tm <= nowMs) current = it; else { next = it; break; }
  }
  if(!next && mergeItem) next = mergeItem;
  return { current, next };
}
function vidhiComputeTracks(items){
  const sorted = items.slice().sort((a,b)=> new Date(a.time) - new Date(b.time));
  const merge = vidhiMergeItem(sorted);
  if(!merge) return null;
  const nowMs = now().getTime();
  const isDual = nowMs < new Date(merge.time).getTime();
  const partnerOne = vidhiSideStatus(sorted, "partnerOne", merge, nowMs);
  const partnerTwo = vidhiSideStatus(sorted, "partnerTwo", merge, nowMs);
  if(!partnerOne.current && !partnerOne.next && !partnerTwo.current && !partnerTwo.next) return null;
  return { sorted, merge, isDual, partnerOne, partnerTwo };
}
/* GUEST HOME HIERARCHY REFINEMENT (2026-08-30): the dual-track home hero
   used to stack four loud, separately-competing blocks — an oversized
   oversized serif slogan naming no real activity, two full bordered/shadowed
   side cards, and a standalone convergence sentence floating below them.
   Screenshots showed this reading as scattered rather than as one live
   moment. Rebuilt as a single eye path: eyebrow -> concise event heading
   (the actual event name, "Vidhi / Pithi", not a slogan) -> one bordered
   .guest-vidhi-module containing both sides as compact columns (a vertical
   divider on desktop, stacked rows on mobile via .guest-vidhi-columns) ->
   the Lunch/merge convergence folded in as a subtle footer bridge inside
   that same module, instead of a separate sentence. Activity titles here
   drop their repeated "Partner One's Side —"/"Partner Two's Side —" prefix (see
   vidhiStripSidePrefix) since the column header already names the side;
   NOW vs NEXT is a small tag rather than another line of text. Scoped to
   new classes (.guest-vidhi-module/-columns/-column/-now/-next/-tag/-merge)
   used ONLY here. All values are still the same data-derived
   tracks.partnerOne/partnerTwo/merge from vidhiComputeTracks — only the rendering
   changed. (The Schedule-detail page's OWN two-side rendering, once a
   separate summary card here, was later redesigned in the GUEST EVENT-
   DETAIL HIERARCHY REFINEMENT pass below — see vidhiGuestDetailSectionsHtml.) */
function vidhiStripSidePrefix(title){
  return String(title||"").replace(/^[^\u2014]{1,40}?['’]s Side\s*[\u2014-]\s*/i, "");
}
function vidhiScheduleSections(tracks){
  const sorted = tracks.sorted;
  const mergeIndex = sorted.findIndex(it => it.id === tracks.merge.id);
  const pre = mergeIndex >= 0 ? sorted.slice(0, mergeIndex) : sorted;
  const together = mergeIndex >= 0 ? sorted.slice(mergeIndex + 1) : [];
  return {
    shared: pre.filter(it => !vidhiSideOf(it)),
    partnerOne: pre.filter(it => vidhiSideOf(it) === "partnerOne"),
    partnerTwo: pre.filter(it => vidhiSideOf(it) === "partnerTwo"),
    merge: tracks.merge,
    together,
  };
}
function isGuestMomentCurrent(item){
  const t = now().getTime();
  return t >= new Date(item.time).getTime() && t < spanEndOf(item);
}
function minutesUntil(iso){ return Math.round((new Date(iso).getTime() - now().getTime()) / 60000); }
function countdownLabel(iso){
  const m = minutesUntil(iso);
  if(m <= 0) return "";
  if(m < 60) return `in ${m} min`;
  const h = Math.floor(m/60), mm = m % 60;
  return mm ? `in ${h}h ${mm}m` : `in ${h}h`;
}

async function copyHashtag(triggerEl){
  const raw = data.wedding.hashtag;
  if(!raw) return;
  const text = raw.startsWith("#") ? raw : "#"+raw;

  try{
    if(navigator.clipboard && window.isSecureContext){
      await navigator.clipboard.writeText(text);
      toast(`Copied ${text} — paste it when you share your photos`);
      return;
    }
  }catch(e){ /* fall through to the legacy fallback below */ }

  const hashtagEl = triggerEl ? triggerEl.querySelector("[data-hashtag-text]") : null;
  let selected = false;
  if(hashtagEl && window.getSelection){
    try{
      const range = document.createRange();
      range.selectNodeContents(hashtagEl);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      selected = true;
    }catch(e){ selected = false; }
  }
  let legacyCopied = false;
  if(selected){
    try{ legacyCopied = !!(document.execCommand && document.execCommand("copy")); }
    catch(e){ legacyCopied = false; }
  }

  if(legacyCopied){
    toast(`Copied ${text} — paste it when you share your photos`);
  } else if(selected){
    toast(`${text} selected — copy it to share your photos`);
  } else {
    toast(`Couldn't copy automatically — the hashtag is ${text}`);
  }
}
function seatingKey(value){
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function seatingDistance(a,b){
  const row = Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    let prev=row[0]; row[0]=i;
    for(let j=1;j<=b.length;j++){
      const old=row[j];
      row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));
      prev=old;
    }
  }
  return row[b.length];
}
function seatingMatches(query){
  const completedToken=/\s$/.test(String(query || ""));
  const q=seatingKey(query);
  if(q.length<2) return [];
  const qTokens=q.split(" ");
  const matches=[];
  (data.seatingTables || []).forEach(table=>table.guests.forEach(name=>{
    const key=seatingKey(name), tokens=key.split(" ");
    const contains=qTokens.every(part=>tokens.some(token=>completedToken ? token===part : token.includes(part) || (token.length>=3 && part.includes(token))));
    const fuzzy=!completedToken && q.length>=4 && (seatingDistance(q,key)<=Math.max(1,Math.floor(q.length/5)) || qTokens.every(part=>tokens.some(token=>seatingDistance(part,token)<=1)));
    if(contains || fuzzy){
      const distance=seatingDistance(q,key);
      const score=key===q?0:key.startsWith(q)?1:contains?2+(Math.abs(tokens.length-qTokens.length)/10)+(distance/1000):3+(distance/100);
      matches.push({name,number:table.number,score});
    }
  }));
  return matches.sort((a,b)=>a.score-b.score || a.name.localeCompare(b.name));
}

/* ==========================================================================
   GUEST UI — V2 "Living program" (2026-12-17)
   --------------------------------------------------------------------------
   Everything above this banner is the guest read layer (time normalization,
   phase/live detection, Vidhi track computation, seating matching,
   transport gate). Everything below is presentation.

   V1 made the site answer questions. V2 keeps every answer where it was and
   gives the weekend a feeling again:
     • Each celebration has its own folio: a palette, a mood line and a
       hand-drawn motif (paisley, marigold toran, garba circle, mandap,
       string lights, sunrise) that draws itself in when the event arrives.
     • The page follows the sky. During the wedding week the paper warms at
       golden hour and turns to night after sunset; a small sun path in the
       answer shows where the day is.
     • The live event is a garland: one bead per moment, the current one in
       bloom.
     • Seating is a place card that unfolds onto a plan of the hall, with
       the walk from the entrance to your table drawn in.
     • The ceremony guide (the missing brochure) follows along with the
       ceremony as it happens, and prints cleanly.
   Gallery's three lessons still hold: know where you are, return to where
   you were, and let motion explain change. All motion stops under
   prefers-reduced-motion. Routes stay hash-based: #/, #/day/<date>,
   #/schedule[/<id>], #/seating, #/guide. The /seating path is still the
   printed-QR entry.

   V3 "Glance, then details" (2026-12-17) keeps all of that and takes away
   reading load:
     • Home answers now / next / when / where at a glance, with one primary
       action that follows the day (Explore the schedule, Getting there,
       Find my table, Follow the ceremony, View what's next, memories).
     • Everything else is one tap away in a sheet: the moment, the venue
       (address, parking, shuttle), the next event, the demo clock.
     • The garland became a quiet step line; the weekend ribbon and the
       tool rows left Home. Today's program folds to before / now / next on
       phones and opens on request; on wide screens it is always open.
     • The demo clock moved from the footer to a small chip in the header.
   ========================================================================== */

const UI_ICONS = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5c3.2 2.6 6 5.2 6 9.3a6 6 0 0 1-12 0c0-4.1 2.8-6.7 6-9.3z"/><path d="M12 10.5v6.5"/></svg>',
  schedule: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v16H6z"/><path d="M9 8.5h6M9 12h6M9 15.5h4"/></svg>',
  seat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><circle cx="12" cy="3.6" r="1.4"/><circle cx="12" cy="20.4" r="1.4"/><circle cx="3.6" cy="12" r="1.4"/><circle cx="20.4" cy="12" r="1.4"/></svg>',
  guide: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z"/><path d="M12 6.5v13"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2"/><path d="M7 14h10v6H7z"/></svg>'
};
const HOME_DAY_ALL = "all";

/* ---------------------------- Event folios ---------------------------- */
/* Line art is generated, not shipped as images: it inherits the event color,
   scales crisply and each stroke can draw itself in (pathLength="1"). */
function artPath(d, cls){ return `<path pathLength="1" class="${cls||'ln'}" d="${d}"/>`; }
function artDot(x, y, r, cls){ return `<circle class="${cls||'dt'}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`; }
function ring(cx, cy, r, n, fn){ let s=""; for(let i=0;i<n;i++){ const a=(Math.PI*2*i)/n - Math.PI/2; s += fn(cx+Math.cos(a)*r, cy+Math.sin(a)*r, a, i); } return s; }
function marigold(x, y, r){
  return `<g class="bloom">${ring(x, y, r*.62, 9, (px,py)=>artDot(px,py,r*.36,'pt'))}${artDot(x,y,r*.4,'ct')}</g>`;
}
function leaf(x, y, len, ang){
  const a = ang*Math.PI/180, ex = x+Math.cos(a)*len, ey = y+Math.sin(a)*len;
  const nx = -Math.sin(a)*len*.28, ny = Math.cos(a)*len*.28;
  const mx = (x+ex)/2, my = (y+ey)/2;
  return artPath(`M${x.toFixed(1)} ${y.toFixed(1)} Q${(mx+nx).toFixed(1)} ${(my+ny).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)} Q${(mx-nx).toFixed(1)} ${(my-ny).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`, 'ln lf');
}
const EVENT_ART = {
  countdown: ()=> ring(120,120,74,8,(x,y,a)=>leaf(120+Math.cos(a)*30,120+Math.sin(a)*30,58,a*180/Math.PI))
    + artPath("M120 32a88 88 0 1 1 -0.1 0") + artPath("M120 70a50 50 0 1 1 -0.1 0","ln fine")
    + ring(120,120,100,24,(x,y)=>artDot(x,y,2.2)) + marigold(120,120,13),
  mehndi: ()=> artPath("M128 30c52 4 80 52 70 102c-10 52-62 82-104 66-34-13-44-56-18-76 22-17 52-4 50 22-2 20-24 26-34 14")
    + artPath("M126 52c38 6 56 42 48 78-8 36-44 56-72 46","ln fine")
    + artPath("M40 220c18-30 16-62 46-84","ln fine") + leaf(52,190,26,-60) + leaf(66,166,24,-20) + leaf(46,206,20,-140)
    + ring(126,128,96,20,(x,y,a,i)=> i%2 ? artDot(x,y,2.4) : "") + artDot(128,30,4) + artDot(196,128,3) + artDot(62,148,3),
  vidhi: ()=> artPath("M4 34Q120 104 236 34") + artPath("M4 22Q120 92 236 22","ln fine")
    + [30,62,94,120,146,178,210].map((x,i)=>{ const y = 34 + (1-Math.pow((x-120)/116,2))*35; const drop = 26 + (i%2?16:0); return artPath(`M${x} ${y.toFixed(1)}v${drop}`,'ln fine') + marigold(x, y+drop+9, 9) + leaf(x, y, 18, 70+(i%2?30:-30)); }).join("")
    + artPath("M96 182c-22 22-14 46 8 52h32c22-6 30-30 8-52z") + artPath("M100 182h40","ln fine") + artDot(120,170,10,'ln') + leaf(112,170,20,-130) + leaf(128,170,20,-50),
  sangeet: ()=> artPath("M120 22a98 98 0 1 1 -0.1 0","ln fine") + artPath("M120 56a64 64 0 1 1 -0.1 0","ln fine")
    + ring(120,120,98,16,(x,y,a,i)=> i%2 ? artDot(x,y,3.4) : artPath(`M${x.toFixed(1)} ${(y-7).toFixed(1)}l4 7-4 7-4-7z`,'ln fine'))
    + artPath("M70 186L170 58") + artPath("M170 186L70 58")
    + artPath("M74 181l-9 11M166 181l9 11M166 63l9-11M74 63l-9-11","ln fine") + marigold(120,122,10),
  wedding: ()=> artPath("M42 222V96M198 222V96M78 222V112M162 222V112")
    + artPath("M30 98Q120 4 210 98") + artPath("M46 96Q120 30 194 96","ln fine")
    + artPath("M42 112Q60 136 78 112Q100 138 120 112Q140 138 162 112Q180 136 198 112","ln fine")
    + [60,100,140,180].map(x=>marigold(x, 128, 6)).join("") + artPath("M24 222h192")
    + `<g class="flame">${artPath("M120 204c-14-14-4-28 0-40 4 12 14 26 0 40z")}${artPath("M120 198c-5-6-2-12 0-17 2 5 5 11 0 17z","ln fine")}</g>`
    + artPath("M104 210h32","ln fine") + artDot(120,30,4),
  reception: ()=> artPath("M0 40Q60 92 120 44Q180 92 240 40","ln fine") + artPath("M0 92Q70 140 140 96Q200 132 240 100","ln fine")
    + [18,42,66,90,110].map(x=>{ const y = 40 + Math.sin(Math.PI*x/120)*40; return artPath(`M${x} ${y.toFixed(1)}v8`,'ln fine') + artDot(x, y+13, 5, 'bulb'); }).join("")
    + [140,164,188,212].map(x=>{ const y = 44 + Math.sin(Math.PI*(x-120)/120)*40; return artPath(`M${x} ${y.toFixed(1)}v8`,'ln fine') + artDot(x, y+13, 5, 'bulb'); }).join("")
    + [[56,170,12],[178,186,9],[120,214,6]].map(([x,y,r],i)=>`<path pathLength="1" class="ln star s${i}" d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}z"/>`).join(""),
  farewell: ()=> artPath("M36 150a84 84 0 0 1 168 0") + ring(120,150,112,13,(x,y,a)=> a > -Math.PI && a < 0 ? artPath(`M${(120+Math.cos(a)*98).toFixed(1)} ${(150+Math.sin(a)*98).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`,'ln fine') : "")
    + artPath("M10 150h220") + artPath("M30 170q15-8 30 0t30 0 30 0 30 0 30 0 30 0","ln fine") + artPath("M54 192q15-8 30 0t30 0 30 0 30 0","ln fine")
    + artPath("M150 60q8-8 16 0q8-8 16 0","ln fine") + artPath("M176 80q6-6 12 0q6-6 12 0","ln fine")
};
function artKey(e){ return e ? e.id.replace(/^event_/, "") : "countdown"; }
function motifSvg(key, cls){
  const make = EVENT_ART[key] || EVENT_ART.countdown;
  return `<svg class="motif ${cls||''} motif-${key}" viewBox="0 0 240 240" aria-hidden="true" focusable="false">${make()}</svg>`;
}
const EVENT_VOICE = {
  mehndi: {mood:"A joyful beginning", line:"Henna, chai and the first hellos between two families."},
  vidhi: {mood:"Blessings & traditions", line:"Two homes, two morning rituals, one lunch together."},
  sangeet: {mood:"An evening of rhythm", line:"Performances, aarti, and a garba circle that keeps growing."},
  wedding: {mood:"Together, forever", line:"Under the mandap, around the fire, seven promises."},
  reception: {mood:"A night to remember", line:"Golden hour drinks, first dance, and the floor stays open late."},
  farewell: {mood:"Until next time", line:"One more breakfast before everyone heads home."}
};
function guestEventMood(e){ return (EVENT_VOICE[artKey(e)] || {}).mood || "Our celebration"; }
function guestEventLine(e){ return (EVENT_VOICE[artKey(e)] || {}).line || ""; }

/* ---------------------------- The sky ---------------------------- */
/* Mid-June in the fictional Sample City: sunrise ≈ 5:25 AM, sunset ≈ 8:31 PM.
   The page follows the sky only during the wedding week; before and after,
   it stays on daylight paper. */
const SUNRISE_H = 5 + 25/60, SUNSET_H = 20 + 31/60;
function hourOf(d){ return d.getHours() + d.getMinutes()/60; }
function skyPhase(){
  if(getPhase() !== "week") return "day";
  const h = hourOf(now());
  if(h < SUNRISE_H - .5 || h >= SUNSET_H + .75) return "night";
  if(h < SUNRISE_H + 1.5) return "dawn";
  if(h < SUNSET_H - 2.5) return "day";
  if(h < SUNSET_H) return "golden";
  return "dusk";
}
function sunsetLabel(){
  const h = hourOf(now());
  const toSunset = Math.round((SUNSET_H - h) * 60);
  if(h < SUNRISE_H) return "Before sunrise";
  if(toSunset > 150) return h < 11 ? "Morning light" : "Afternoon light";
  if(toSunset > 0) return toSunset <= 60 ? `Golden hour · sunset in ${toSunset} min` : "Golden hour · sunset 8:31 PM";
  return "After sunset";
}
function sunPathHtml(){
  if(getPhase() !== "week") return "";
  const h = hourOf(now());
  const p = Math.max(0, Math.min(1, (h - SUNRISE_H) / (SUNSET_H - SUNRISE_H)));
  const up = h >= SUNRISE_H && h <= SUNSET_H;
  const x = (1-p)*(1-p)*8 + 2*(1-p)*p*60 + p*p*112, y = (1-p)*(1-p)*34 + 2*(1-p)*p*(-14) + p*p*34;
  return `<span class="sun-path" title="${esc(sunsetLabel())}">
      <svg viewBox="0 0 120 40" aria-hidden="true" focusable="false"><path class="sun-arc" d="M8 34Q60 -14 112 34"/><path class="sun-horizon" d="M2 34h116"/>
      ${up ? `<circle class="sun" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5"/>` : `<path class="moon" d="M64 13a7 7 0 1 0 6 11 5.6 5.6 0 1 1-6-11z"/>`}</svg>
      <span class="sun-label">${esc(sunsetLabel())}</span>
    </span>`;
}
function applySky(){
  const app = document.querySelector(".guest-app");
  if(app) app.setAttribute("data-sky", skyPhase());
}

/* ---------------------------- Routing ---------------------------- */
function parseRoute(){
  if(isSeatingRoute()) return {view:"seating-page"};
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  if(parts[0] === "schedule") return {view:"timeline", eventId: parts[1] && ev(parts[1]) ? parts[1] : null};
  if(parts[0] === "seating") return {view:"seating"};
  if(parts[0] === "guide") return {view:"guide"};
  if(parts[0] === "day" && (parts[1] === HOME_DAY_ALL || guestDayGroups().some(d=>d.id === parts[1]))) return {view:"home", day: parts[1]};
  return {view:"home", day:null};
}
function routeHash(r){
  if(r.view === "timeline") return r.eventId ? `#/schedule/${encodeURIComponent(r.eventId)}` : "#/schedule";
  if(r.view === "seating") return "#/seating";
  if(r.view === "guide") return "#/guide";
  if(r.view === "home" && r.day) return `#/day/${encodeURIComponent(r.day)}`;
  return "#/";
}
const placeMemory = new Map();
let pendingFocusKey = null;
let navDirection = 0;
function rememberPlace(){
  const focusKey = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute("data-return-key");
  const prev = placeMemory.get(location.hash || "#/") || {};
  placeMemory.set(location.hash || "#/", {y: window.scrollY, focusKey: focusKey || prev.focusKey || null});
}
function navigate(route, opts){
  const o = opts || {};
  rememberPlace();
  if(o.returnKey){
    const mem = placeMemory.get(location.hash || "#/") || {y: window.scrollY};
    mem.focusKey = o.returnKey;
    placeMemory.set(location.hash || "#/", mem);
  }
  navDirection = o.direction || 0;
  const hash = routeHash(route);
  if((location.hash || "#/") === hash){ applyRoute(false); return; }
  if(o.replace) history.replaceState(null, "", hash); else history.pushState(null, "", hash);
  applyRoute(false);
}
function applyRoute(isHistory){
  const r = parseRoute();
  if(r.view === "seating-page"){ renderSeatingPage(); return; }
  const shellMissing = !document.getElementById("guest-view-home");
  const prevView = state.guestView;
  state.guestView = r.view;
  state.guestScheduleEventId = r.view === "timeline" ? r.eventId : null;
  state.homeDay = r.view === "home" ? r.day : null;
  if(shellMissing) renderShell(); else updateShellChrome();
  renderActiveView();
  const mem = placeMemory.get(location.hash || "#/");
  if(isHistory && mem){
    window.scrollTo(0, mem.y || 0);
    if(mem.focusKey) focusReturnKey(mem.focusKey);
  } else if(pendingFocusKey){
    focusReturnKey(pendingFocusKey);
  } else if(!state.keepScroll){
    window.scrollTo(0, 0);
    if(!shellMissing && prevView !== r.view) document.getElementById("guest-main")?.focus({preventScroll:true});
  }
  pendingFocusKey = null;
  state.keepScroll = false;
}
function focusReturnKey(key){
  const target = document.querySelector(`[data-return-key="${CSS.escape(key)}"]`);
  if(!target) return;
  target.focus({preventScroll:true});
  const rect = target.getBoundingClientRect();
  if(rect.top < 80 || rect.bottom > window.innerHeight - 90) target.scrollIntoView({block:"center"});
  target.classList.add("is-returned");
  setTimeout(()=>target.classList.remove("is-returned"), 1400);
}

/* ---------------------------- Small helpers ---------------------------- */
function coupleMonogram(){
  const parts = String(data.wedding.coupleNames||"").split(/\s*&\s*/).filter(Boolean);
  if(parts.length < 2) return esc(data.wedding.coupleNames||"");
  return `<span class="seal" aria-hidden="true">${parts.map(p=>esc(p.trim()[0])).join("")}</span><span class="seal-names">${parts.map(p=>esc(p.trim())).join('<span class="mono-amp"> &amp; </span>')}</span>`;
}
function coupleTitleHtml(){
  const parts = String(data.wedding.coupleNames||"").split(/\s*&\s*/).filter(Boolean);
  return parts.length === 2 ? `${esc(parts[0])} <span class="title-amp">&amp;</span> ${esc(parts[1])}` : esc(data.wedding.coupleNames||"");
}
function eventAccentKey(e){ return e ? e.id.replace(/^event_/, "") : "default"; }
function venueCity(venue){
  if(!venue || !venue.address) return "";
  const bits = venue.address.split(",").map(s=>s.trim());
  return bits.length >= 3 ? bits.slice(1).join(", ").replace(/\s+\d{5}(?:-\d{4})?$/, "") : "";
}
function dayLabelLong(dayId){ return fmtDate(dayId+"T12:00:00", {weekday:'long', month:'long', day:'numeric'}); }
function dayLabelShort(dayId){ return fmtDate(dayId+"T12:00:00", {weekday:'short'}); }
function dayNum(dayId){ return fmtDate(dayId+"T12:00:00", {day:'numeric'}); }
function todayKey(){
  const t = now();
  const pad = n=>String(n).padStart(2,"0");
  return `${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(t.getDate())}`;
}
function defaultProgrammeDay(){
  const phase = getPhase();
  if(phase !== "week") return HOME_DAY_ALL;
  const days = guestDayGroups();
  const key = todayKey();
  if(days.some(d=>d.id === key)) return key;
  const next = days.find(d=>d.id > key);
  return next ? next.id : HOME_DAY_ALL;
}
function eventRangeLabel(e){ return `${fmtTime(e.startTime)} – ${fmtTime(e.endTime)}`; }
function eventStatus(e){
  const t = now().getTime();
  const s = new Date(e.startTime).getTime(), en = new Date(e.endTime).getTime();
  if(t >= en) return "past";
  if(t >= s) return "live";
  return "upcoming";
}
function relativeDayPhrase(iso){
  const d = new Date(iso);
  const today = new Date(now().getFullYear(), now().getMonth(), now().getDate());
  const that = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = Math.round((that - today) / 86400000);
  if(diff === 0) return "Today";
  if(diff === 1) return "Tomorrow";
  return fmtDate(d, {weekday:'long', month:'long', day:'numeric'});
}
function reducedMotion(){ return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }

/* A handful of petals, once, for a completed moment (copying the hashtag,
   finding your table, spotting every ritual). Positions are set through
   the CSSOM so the strict style-src policy still holds. */
function petalBurst(originEl){
  if(!originEl || reducedMotion()) return;
  const r = originEl.getBoundingClientRect();
  const layer = document.createElement("div");
  layer.className = "petal-layer";
  layer.setAttribute("aria-hidden", "true");
  for(let i=0;i<12;i++){
    const p = document.createElement("span");
    p.className = "petal p" + (i%3);
    const a = (Math.PI*2*i)/12 + Math.random()*.4;
    const d = 46 + Math.random()*46;
    p.style.setProperty("--x0", `${r.left + r.width/2}px`);
    p.style.setProperty("--y0", `${r.top + r.height/2}px`);
    p.style.setProperty("--dx", `${Math.cos(a)*d}px`);
    p.style.setProperty("--dy", `${Math.sin(a)*d - 24}px`);
    p.style.setProperty("--rot", `${Math.round(Math.random()*240-120)}deg`);
    p.style.setProperty("--delay", `${Math.round(Math.random()*90)}ms`);
    layer.appendChild(p);
  }
  document.body.appendChild(layer);
  setTimeout(()=>layer.remove(), 1500);
}

/* ---------------------------- Photo tools ---------------------------- */
function photoToolHtml(kicker, title, body, action, ariaLabel){
  return `<section class="tool-row is-camera" aria-label="${esc(ariaLabel || title)}">
      <span class="tool-icon" aria-hidden="true">${ICONS.camera}</span>
      <div class="tool-copy">${kicker ? `<span class="tool-kicker">${kicker}</span>` : ""}<h2 class="tool-title">${esc(title)}</h2><p>${body}</p></div>
      ${action}
    </section>`;
}
function guestPhotoDisabledCardHtml(event){
  return photoToolHtml("", "Photo sharing starts at the family ceremony",
    "We can’t wait to see the celebration through your eyes — the shared camera opens once the family ceremony begins.",
    `<button class="tool-action" type="button" disabled aria-disabled="true">Check back tomorrow</button>`,
    `Photo sharing for ${event.title} — check back tomorrow`);
}
function guestPhotoComingSoonCardHtml(){
  return photoToolHtml("Coming soon", "Event camera", "Photo sharing starts at the family ceremony.",
    `<button class="tool-action" type="button" disabled aria-disabled="true">Check back in during the next event.</button>`);
}
function guestLivePhotoCtaHtml(requestedEventId){
  const liveEventId = guestLiveEventId();
  if(!liveEventId){
    if(!requestedEventId){
      const earliest = guestEvents()[0];
      if(earliest && now() < new Date(earliest.startTime)) return guestPhotoComingSoonCardHtml();
    }
    return "";
  }
  if(requestedEventId && requestedEventId !== liveEventId) return "";
  const event = ev(liveEventId);
  if(!event) return "";
  if(event.id === MEHNDI_EVENT_ID) return guestPhotoDisabledCardHtml(event);
  const config = guestPhotoLinkForEvent(liveEventId);
  if(!config) return "";
  const qr = typeof config.qrImageUrl === "string" && /^(?:https:\/\/|qr\/)/i.test(config.qrImageUrl)
    ? `<details class="tool-qr"><summary>Show QR code</summary><img src="${esc(config.qrImageUrl)}" alt="QR code for the ${esc(event.title)} event camera"></details>`
    : "";
  return photoToolHtml(`<span class="live-dot" aria-hidden="true"></span>Live at ${esc(event.title)}`, "Take a photo with us",
    "Capture and share the moments that stand out to you." + qr,
    `<a class="tool-action is-primary" href="${esc(config.url)}" target="_blank" rel="noopener" aria-label="Open the ${esc(event.title)} event camera to add photos (opens in a new tab)">Open event camera ${UI_ICONS.arrow}</a>`);
}

/* ---------------------------- Seating ---------------------------- */
/* The hall, drawn to the same layout as the Ops floor plan: stage at the top,
   dance floor in the middle, tables 1–3 on the left, 4–6 on the right, 7–8
   in front, one entrance at the bottom. */
const HALL_TABLES = {1:[150,160],2:[150,270],3:[150,380],4:[650,160],5:[650,270],6:[650,380],7:[300,470],8:[500,470]};
function hallWalk(n){
  const t = HALL_TABLES[n];
  if(!t) return "";
  const [x,y] = t;
  if(n === 7) return "M400 548V470H342";
  if(n === 8) return "M400 548V470H458";
  if(x < 400) return `M400 548V428H226V${y}H192`;
  return `M400 548V428H574V${y}H608`;
}
function hallPlanSvg(yours, opts){
  const o = opts || {};
  const tables = data.seatingTables || [];
  return `<svg class="hall ${o.cls||''}" viewBox="0 0 800 580" role="img" aria-label="${yours ? `Room plan with table ${yours} highlighted and the walk from the entrance` : "Room plan of the reception hall"}">
      <rect class="hall-room" x="20" y="20" width="760" height="530" rx="28"/>
      <rect class="hall-stage" x="300" y="56" width="200" height="54" rx="10"/><text class="hall-label" x="400" y="90">Stage</text>
      <rect class="hall-floor" x="280" y="160" width="240" height="230" rx="18"/><text class="hall-label" x="400" y="281">Dance floor</text>
      ${yours ? `<path class="hall-walk" pathLength="1" d="${hallWalk(yours)}"/>` : ""}
      ${tables.map(t=>{ const c = HALL_TABLES[t.number]; if(!c) return ""; const mine = t.number === yours;
        return `<g class="hall-table ${mine?'is-yours':''}"><circle cx="${c[0]}" cy="${c[1]}" r="40"/>${mine ? `<circle class="hall-glow" cx="${c[0]}" cy="${c[1]}" r="40"/>` : ""}<text x="${c[0]}" y="${c[1]+9}">${t.number}</text></g>`; }).join("")}
      <path class="hall-door" d="M360 550h80"/><text class="hall-label is-small" x="400" y="574">Entrance</text>
    </svg>`;
}
let seatFinderSeq = 0;
function seatFinderHtml(opts){
  const o = opts || {};
  const id = `seat-finder-${++seatFinderSeq}`;
  const tables = data.seatingTables || [];
  return `<div class="seat-finder ${o.compact ? 'is-compact' : ''}" data-seat-finder>
    <label class="seat-label" for="${id}">${esc(o.label || "Find your table")}</label>
    <div class="seat-field">
      <span class="seat-field-icon">${UI_ICONS.search}</span>
      <input id="${id}" class="seat-input" type="search" inputmode="search" placeholder="Type your name" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="search" aria-describedby="${id}-hint">
    </div>
    <p class="seat-hint" id="${id}-hint">First name, last name or a close spelling works.</p>
    <div class="seat-result" data-seat-result aria-live="polite"></div>
    ${o.withList ? `<details class="seat-browse" data-seat-browse><summary>Browse all ${tables.length} tables</summary>
      <div class="seat-browse-list">${tables.map(t=>`<div class="seat-browse-table" data-seat-table="${t.number}"><h3>Table ${t.number}<span>${t.guests.length} guests</span></h3><ul>${t.guests.map(n=>`<li>${esc(n)}</li>`).join("")}</ul></div>`).join("")}</div>
    </details>` : ""}
  </div>`;
}
function tablemates(match){
  const table = (data.seatingTables||[]).find(t=>t.number === match.number);
  if(!table) return "";
  const others = table.guests.filter(n=>n !== match.name).map(n=>n.split(" ")[0]);
  if(!others.length) return "";
  const shown = others.slice(0,3);
  const rest = others.length - shown.length;
  return `With ${shown.map(esc).join(", ")}${rest ? ` and ${rest} more` : ""}`;
}
function placeCardHtml(match){
  const tables = data.seatingTables || [];
  return `<div class="place-card" role="group" aria-label="${esc(match.name)}, table ${match.number}" tabindex="-1">
    <div class="place-card-tent" aria-hidden="true"><span class="place-card-crest">${motifSvg("reception","is-mini")}</span></div>
    <div class="place-card-body">
      <span class="place-card-name">${esc(match.name)}</span>
      <span class="place-card-label">Your table</span>
      <span class="place-card-number">${match.number}</span>
      <span class="place-card-mates">${tablemates(match)}</span>
    </div>
    <div class="place-card-plan">${hallPlanSvg(match.number, {cls:"is-card"})}
      <p class="place-card-note">${match.number <= 3 ? "Left of the dance floor" : match.number <= 6 ? "Right of the dance floor" : "In front, by the entrance"} · Table ${match.number} of ${tables.length}</p></div>
  </div>`;
}
function wireSeatFinders(scope){
  scope.querySelectorAll("[data-seat-finder]").forEach(finder=>{
    const input = finder.querySelector(".seat-input");
    const out = finder.querySelector("[data-seat-result]");
    let lastKey = "";
    const show = (match, celebrate)=>{
      out.innerHTML = placeCardHtml(match);
      finder.querySelectorAll("[data-seat-table]").forEach(t=>t.classList.toggle("is-yours", +t.getAttribute("data-seat-table") === match.number));
      if(celebrate) setTimeout(()=>petalBurst(out.querySelector(".place-card-number")), 420);
    };
    input.addEventListener("focus", ()=>{
      /* Phones: keep the field and its answer above the keyboard. */
      if(window.innerWidth < 720) setTimeout(()=>input.scrollIntoView({block:"start", behavior: reducedMotion() ? "auto" : "smooth"}), 260);
    });
    input.addEventListener("input", ()=>{
      const raw = input.value;
      if(raw.trim().length < 2){ out.innerHTML = ""; lastKey = ""; return; }
      const matches = seatingMatches(raw);
      const key = matches.map(m=>m.name+m.number).join("|") || "none";
      if(key === lastKey) return;
      lastKey = key;
      if(!matches.length){
        out.innerHTML = `<p class="seat-none">We couldn’t find “${esc(raw.trim())}”. Try a shorter spelling${finder.querySelector("[data-seat-browse]") ? ", or browse the full list below" : ""}.</p>`;
        return;
      }
      if(matches.length === 1){ show(matches[0], true); return; }
      out.innerHTML = `<div class="seat-choices"><p class="seat-choices-head">${matches.length} guests match — tap your name</p>${matches.slice(0,8).map((m,i)=>`<button type="button" class="seat-choice" data-seat-choice="${i}"><span>${esc(m.name)}</span><span class="seat-choice-table">Table ${m.number}</span></button>`).join("")}</div>`;
      out.querySelectorAll("[data-seat-choice]").forEach(b=>b.addEventListener("click", ()=>{
        show(matches[+b.getAttribute("data-seat-choice")], true);
        out.querySelector(".place-card")?.focus();
      }));
    });
    input.addEventListener("keydown", e=>{ if(e.key === "Enter"){ input.blur(); } });
  });
}

/* ---------------------------- The answer (Home, top) ---------------------------- */
function factRow(label, valueHtml, extraClass){
  return `<div class="fact ${extraClass||''}"><dt>${esc(label)}</dt><dd>${valueHtml}</dd></div>`;
}
function whereHtml(venue){
  if(!venue) return `<span class="fact-main">To be announced</span>`;
  const directions = venueHasUsableAddress(venue)
    ? ` <a class="fact-link" href="https://maps.google.com/?q=${encodeURIComponent(venue.address)}" target="_blank" rel="noopener">Directions ${UI_ICONS.arrow}</a>` : "";
  return `<span class="fact-main">${esc(venue.name)}</span>${venue.address ? `<span class="fact-sub">${esc(venue.address)}</span>` : ""}${directions}`;
}
function shuttleFactHtml(event, upcomingOnly){
  const list = guestFacingTransportation(event ? event.id : null).filter(t=>!upcomingOnly || new Date(t.departureTime).getTime() > now().getTime());
  if(!list.length) return "";
  return factRow("Shuttle", list.map(t=>`<span class="fact-main">${fmtTime(t.departureTime)} · ${esc(venueOf(t.pickupVenueId)?.name || "Pickup TBD")}</span><span class="fact-sub">${t.arrivalTime ? `Arrives ~${fmtTime(t.arrivalTime)} at ${esc(venueOf(t.destinationVenueId)?.name || "the venue")}. ` : ""}${t.guestInstructions ? esc(t.guestInstructions) : ""}</span>`).join(""));
}
function vidhiAnswerTracksHtml(tracks){
  const col = (key, side)=>`<div class="track">
      <span class="track-label">${esc(sideLabel(key))}</span>
      ${side.current ? `<span class="track-now"><span class="tag tag-now">Now</span>${esc(vidhiStripSidePrefix(displayTitle(side.current)))}</span>` : `<span class="track-now is-pending">Not started yet</span>`}
      ${side.next ? `<span class="track-next"><span class="tag">Next</span>${esc(vidhiStripSidePrefix(displayTitle(side.next)))} <span class="track-when">${countdownLabel(side.next.time)}</span></span>` : ""}
    </div>`;
  return `<div class="answer-tracks" aria-label="Two sides, running in parallel">
      <span class="answer-tracks-label">Two homes, two rituals, at the same time</span>
      <div class="tracks">${col("partnerOne", tracks.partnerOne)}${col("partnerTwo", tracks.partnerTwo)}</div>
      <p class="tracks-merge"><span class="merge-knot" aria-hidden="true"></span>Together at ${esc(vidhiStripSidePrefix(displayTitle(tracks.merge)))} · ${fmtTime(tracks.merge.time)} ${countdownLabel(tracks.merge.time)}</p>
    </div>`;
}
function answerModel(){
  const phase = getPhase();
  if(phase === "planning"){
    const bounds = weddingWeekBounds();
    const first = guestEvents()[0];
    const days = daysUntil(bounds.start);
    const venue = first ? venueOf(first.venueId) : null;
    return {state:"countdown", art:"countdown", kicker:"We’re getting married", titleHtml: coupleTitleHtml(), title: data.wedding.coupleNames,
      lead: `<p class="countdown" aria-label="${days} days to go"><span class="countdown-num">${days}</span><span class="countdown-unit">day${days===1?'':'s'} until the ${esc(first ? first.title : "celebration")}</span></p>`,
      facts: factRow("When", `<span class="fact-main">${fmtDate(bounds.start+"T00:00:00",{month:'long',day:'numeric'})} – ${fmtDate(bounds.end+"T00:00:00",{month:'long',day:'numeric',year:'numeric'})}</span><span class="fact-sub">${guestEvents().length} celebrations across ${guestDayGroups().length} days</span>`)
        + (venueCity(venue) ? factRow("Where", `<span class="fact-main">${esc(venueCity(venue))}</span><span class="fact-sub">Four venues, a short drive apart</span>`) : "")
        + (first ? factRow("First up", `<span class="fact-main">${esc(first.title)}</span><span class="fact-sub">${esc(fmtDate(first.startTime,{weekday:'long',month:'long',day:'numeric'}))} · ${fmtTime(first.startTime)} · ${esc(venue ? venue.name : "Venue TBD")}</span>`) : ""),
      next:"", eventId: first ? first.id : null, venueId: first ? first.venueId : null};
  }
  if(phase === "post"){
    return {state:"post", art:"farewell", kicker:"With love", title:"Thank you", titleHtml:"Thank you",
      facts:`<p class="answer-lede">Four days, six celebrations, and you were part of them. ${esc(data.wedding.coupleNames)} are so grateful.</p>`, next:"", eventId:null};
  }
  const cur = guestCurrentItem();
  const liveEvent = guestLiveEvent();
  const event = cur ? ev(cur.eventId) : liveEvent;
  if(event){
    const venue = venueOf(event.venueId);
    let kicker = `Happening now · ${esc(event.title)}`;
    let title = cur ? displayTitle(cur) : event.title;
    let tracksHtml = "";
    if(event.id === VIDHI_EVENT_ID){
      const tracks = vidhiComputeTracks(guestTimelineForEvent(event.id));
      if(tracks && tracks.isDual){ tracksHtml = vidhiAnswerTracksHtml(tracks); title = event.title; kicker = `Happening now · ${esc(event.title)}`; }
    }
    const when = cur
      ? `<span class="fact-main">Started ${esc(displayTimeLabel(cur))}</span><span class="fact-sub">${esc(event.title)} until ${fmtTime(event.endTime)}</span>`
      : `<span class="fact-main">${eventRangeLabel(event)}</span><span class="fact-sub">In progress</span>`;
    const seat = event.id === "event_reception" && (data.seatingTables||[]).length
      ? factRow("Your seat", seatFinderHtml({compact:true, label:"Type your name to find your table"}), "fact-seat") : "";
    return {state:"live", art: artKey(event), kicker, title, titleHtml: esc(title), tracksHtml,
      facts: factRow("When", when) + factRow("Where", whereHtml(venue)) + seat + shuttleFactHtml(event, true),
      eventId: event.id, curId: cur ? cur.id : null, venueId: event.venueId};
  }
  const upcoming = guestEvents().find(e=>new Date(e.startTime).getTime() > now().getTime());
  if(upcoming){
    const venue = venueOf(upcoming.venueId);
    const sameDay = isSameDay(new Date(upcoming.startTime), now());
    const mins = minutesUntil(upcoming.startTime);
    const lead = sameDay ? `<p class="countdown is-soon" aria-label="Starts ${countdownLabel(upcoming.startTime)}"><span class="countdown-num">${mins < 60 ? mins : `${Math.floor(mins/60)}<span class="countdown-sep">h</span>${String(mins%60).padStart(2,"0")}`}</span><span class="countdown-unit">${mins < 60 ? "minutes until we begin" : "until we begin"}</span></p>` : "";
    return {state:"upcoming", art: artKey(upcoming), kicker: sameDay ? `Next today · ${fmtTime(upcoming.startTime)}` : `Next · ${esc(relativeDayPhrase(upcoming.startTime))}`, title: upcoming.title, titleHtml: esc(upcoming.title), lead,
      facts: factRow("When", `<span class="fact-main">${esc(fmtDate(upcoming.startTime,{weekday:'long',month:'long',day:'numeric'}))}</span><span class="fact-sub">${eventRangeLabel(upcoming)}</span>`) + factRow("Where", whereHtml(venue)) + shuttleFactHtml(upcoming, true),
      next: "", eventId: upcoming.id, venueId: upcoming.venueId};
  }
  return {state:"post", art:"farewell", kicker:"With love", title:"Thank you", titleHtml:"Thank you", facts:`<p class="answer-lede">That was the last celebration. Thank you for being part of it.</p>`, next:"", eventId:null};
}
/* ---------------------------- V3: glance, then details ---------------------------- */
/* The home answers five questions at a glance (what's happening, what's
   next, when, where, anything to do) and keeps everything else one tap away
   in a sheet. Every action here has a working destination; anything that
   would lead nowhere in this build (map links to fictional addresses, a
   photo camera with no link) is left out rather than shown disabled. */
const G3_ICONS = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'
};
const RECEPTION_SEATED_BY = "19:35"; // grand entrances: after this, "Find my table" gives way to "What's next"
function momentRangeLabel(item){
  const end = Math.min(spanEndOf(item), new Date(ev(item.eventId)?.endTime || item.time).getTime());
  return end > new Date(item.time).getTime() ? `${fmtTime(item.time)} – ${fmtTime(new Date(end))}` : fmtTime(item.time);
}
function memoriesHref(){
  /* The Gallery is a sibling demo on the portfolio only. Standalone, there is
     nowhere to send guests, so the hashtag stands in. */
  return /\/demos\/wedding-guest(?:\.html)?\/?$/.test(location.pathname) ? "/demos/wedding-gallery" : null;
}
function venueButtonHtml(venue, key){
  if(!venue) return `<span class="g3-venue is-tba">Venue to be announced</span>`;
  return `<button type="button" class="g3-venue" data-g3-venue="${esc(venue.id)}" data-return-key="${esc(key || "g3-venue")}">${G3_ICONS.pin}<span>${esc(venue.name)}</span><span class="visually-hidden">: address, parking and how to get there</span></button>`;
}
function g3PrimaryAction(m){
  const e = m.eventId ? ev(m.eventId) : null;
  const venue = m.venueId ? venueOf(m.venueId) : null;
  const directions = venue ? {label: venueHasUsableAddress(venue) ? "Get directions" : "Getting there", attrs:`data-g3-venue="${esc(venue.id)}"`} : null;
  if(m.state === "countdown") return {label:"Explore the schedule", href:"#/schedule", attrs:"data-route-schedule"};
  if(m.state === "post"){
    const g = memoriesHref();
    if(g) return {label:"Explore memories", href:g, attrs:""};
    return data.wedding.hashtag ? {label:`Copy ${data.wedding.hashtag}`, icon:"copy", attrs:"data-copy-hashtag", note:"Tag your photos so everyone can find them."} : null;
  }
  if(!e) return null;
  const t = now().getTime();
  if(m.state === "upcoming"){
    const sameDay = isSameDay(new Date(e.startTime), now());
    return sameDay && minutesUntil(e.startTime) <= 180 && directions ? directions : {label:"Explore the schedule", href:"#/schedule", attrs:"data-route-schedule"};
  }
  const started = (t - new Date(e.startTime).getTime()) / 60000;
  if(e.id === "event_reception" && (data.seatingTables||[]).length && t < new Date(`${e.startTime.slice(0,10)}T${RECEPTION_SEATED_BY}:00`).getTime())
    return {label:"Find my table", href:"#/seating", attrs:"data-g3-find-table"};
  if(started < 20 && directions) return directions;
  if(e.id === "event_wedding" && guideCurrentIndex() >= 0) return {label:"Follow the ceremony", href:"#/guide", attrs:`data-route-guide data-return-key="g3-primary"`};
  return {label:"View what’s next", href:routeHash({view:'timeline', eventId:e.id}), attrs:`data-route-event="${esc(e.id)}" data-return-key="g3-primary"`};
}
function g3PrimaryHtml(m){
  const a = g3PrimaryAction(m);
  if(!a) return "";
  const inner = a.icon ? `${UI_ICONS[a.icon]}<span>${esc(a.label)}</span>` : `<span>${esc(a.label)}</span>${UI_ICONS.arrow}`;
  const el = a.href
    ? `<a class="g3-primary" href="${esc(a.href)}" ${a.attrs}${/data-return-key/.test(a.attrs) ? "" : ' data-return-key="g3-primary"'}>${inner}</a>`
    : `<button type="button" class="g3-primary" ${a.attrs} data-return-key="g3-primary">${inner}</button>`;
  return `<div class="g3-actions">${el}${a.note ? `<p class="g3-action-note">${esc(a.note)}</p>` : ""}</div>`;
}
function g3NextHtml(m){
  if(m.state === "post" || m.tracksHtml) return "";
  if(m.state === "countdown"){
    const first = guestEvents()[0];
    return first ? `<button type="button" class="g3-next" data-g3-event="${esc(first.id)}" data-return-key="g3-next"><span class="g3-next-label">First up</span><span class="g3-next-title">${esc(first.title)}</span><span class="g3-next-when">${esc(fmtDate(first.startTime,{weekday:'short',month:'short',day:'numeric'}))}, ${fmtTime(first.startTime)}</span>${G3_ICONS.chevron}</button>` : "";
  }
  if(m.state === "upcoming") return "";
  const next = guestUpcomingItem();
  const nextEvent = guestEvents().find(e=>new Date(e.startTime).getTime() > now().getTime());
  if(next && next.eventId === m.eventId){
    const cd = countdownLabel(next.time);
    return `<button type="button" class="g3-next" data-g3-moment="${esc(next.id)}" data-return-key="g3-next"><span class="g3-next-label">Up next</span><span class="g3-next-title">${esc(displayTitle(next))}</span><span class="g3-next-when">${esc(fmtTime(next.time))}${cd ? ` · ${cd}` : ""}</span>${G3_ICONS.chevron}</button>`;
  }
  if(nextEvent){
    const sameDay = isSameDay(new Date(nextEvent.startTime), now());
    return `<button type="button" class="g3-next" data-g3-event="${esc(nextEvent.id)}" data-return-key="g3-next"><span class="g3-next-label">Up next</span><span class="g3-next-title">${esc(nextEvent.title)}</span><span class="g3-next-when">${sameDay ? fmtTime(nextEvent.startTime) : `${esc(relativeDayPhrase(nextEvent.startTime))}, ${fmtTime(nextEvent.startTime)}`}</span>${G3_ICONS.chevron}</button>`;
  }
  return `<p class="g3-next is-static"><span class="g3-next-label">Up next</span><span class="g3-next-title">That’s the last moment of the weekend.</span></p>`;
}
/* Simplified progress: a thin line of steps, no labels to read. The words
   ("3 of 8") carry the meaning; the steps are decoration. */
function g3ProgressHtml(e, cur){
  const items = guestTimelineForEvent(e.id);
  if(items.length < 2 || !cur) return "";
  const idx = items.findIndex(i=>i.id === cur.id);
  if(idx < 0) return "";
  return `<div class="g3-progress"><ol class="g3-steps" aria-hidden="true">${items.map((it,i)=>`<li class="${i<idx?'is-past':i===idx?'is-now':''}"></li>`).join("")}</ol><span class="g3-progress-label">${idx+1} of ${items.length} at ${esc(e.title)}</span></div>`;
}
function g3MetaHtml(m){
  const e = m.eventId ? ev(m.eventId) : null;
  const venue = m.venueId ? venueOf(m.venueId) : null;
  if(m.state === "countdown"){
    const b = weddingWeekBounds();
    return `<p class="g3-meta"><span class="g3-when">${fmtDate(b.start+"T00:00:00",{month:'long',day:'numeric'})} – ${fmtDate(b.end+"T00:00:00",{month:'long',day:'numeric',year:'numeric'})}</span><span class="g3-where-plain">${esc(data.wedding.city || "")}</span></p>`;
  }
  if(m.state === "post" || !e) return "";
  const cur = m.curId ? tlItem(m.curId) : null;
  const when = m.state === "live"
    ? (cur && !m.tracksHtml ? momentRangeLabel(cur) : `Until ${fmtTime(e.endTime)}`)
    : (isSameDay(new Date(e.startTime), now()) ? eventRangeLabel(e) : `${esc(fmtDate(e.startTime,{weekday:'long',month:'long',day:'numeric'}))} · ${eventRangeLabel(e)}`);
  return `<p class="g3-meta"><span class="g3-when">${when}</span>${venueButtonHtml(venue, "g3-venue")}</p>`;
}
function answerHtml(){
  const m = answerModel();
  const e = m.eventId ? ev(m.eventId) : null;
  const cur = m.curId ? tlItem(m.curId) : null;
  const titleInner = m.titleHtml || esc(m.title);
  const tappable = m.state === "live" && cur && !m.tracksHtml;
  const titleHtml = tappable
    ? `<button type="button" class="g3-title-btn" data-g3-moment="${esc(cur.id)}" data-return-key="g3-title">${titleInner}<span class="g3-title-more" aria-hidden="true">${G3_ICONS.chevron}</span><span class="visually-hidden">: more about this moment</span></button>`
    : titleInner;
  return `<section class="answer folio g3-answer is-${m.state}" data-accent="${m.art}" data-answer-state="${m.state}" data-answer-key="${esc(m.state+':'+m.title)}" aria-labelledby="answer-title">
      <div class="folio-art" aria-hidden="true">${motifSvg(m.art)}</div>
      <div class="answer-top"><p class="answer-kicker">${m.state === "live" ? '<span class="live-dot" aria-hidden="true"></span>' : ""}${m.kicker}</p>${sunPathHtml()}</div>
      <h1 class="answer-title" id="answer-title">${titleHtml}</h1>
      ${e && m.state !== "countdown" ? `<p class="answer-mood">${esc(guestEventLine(e))}</p>` : ""}
      ${m.lead || ""}
      ${m.state === "post" ? m.facts : g3MetaHtml(m)}
      ${tappable ? g3ProgressHtml(e, cur) : ""}
      ${m.tracksHtml || ""}
      ${g3NextHtml(m)}
      ${g3PrimaryHtml(m)}
    </section>`;
}

/* Today, folded: the moment before, the one now and the one after. The full
   program (day chips, every event) opens below on request, and stays open
   for the rest of the visit. On wide screens it is always open. */
function g3NearItems(){
  const tk = todayKey();
  const items = guestTimeline().filter(it=>dayKeyOf(it) === tk);
  if(!items.length) return [];
  const t = now().getTime();
  let i = items.findIndex(it=>isGuestMomentCurrent(it));
  if(i < 0){
    const n = items.findIndex(it=>new Date(it.time).getTime() > t);
    i = n < 0 ? items.length - 1 : n;
  }
  const start = Math.max(0, Math.min(i - 1, items.length - 3));
  return items.slice(start, start + 3);
}
function g3NearHtml(){
  const items = g3NearItems();
  if(!items.length) return "";
  const t = now().getTime();
  return `<ol class="g3-near">${items.map(it=>{
      const curr = isGuestMomentCurrent(it), past = !curr && t >= spanEndOf(it);
      const label = curr ? "Now" : past ? "Earlier" : "Next";
      return `<li><button type="button" class="g3-near-row ${curr?'is-current':past?'is-past':''}" data-g3-moment="${esc(it.id)}" data-return-key="near-${esc(it.id)}">
        <span class="g3-near-time">${esc(fmtTime(it.time))}</span>
        <span class="g3-near-copy"><span class="g3-near-title">${esc(displayTitle(it))}</span><span class="g3-near-meta">${esc(ev(it.eventId)?.title || "")}</span></span>
        <span class="g3-near-state">${label}</span></button></li>`; }).join("")}</ol>`;
}
function g3ProgramHtml(){
  const near = state.homeDay ? "" : g3NearHtml();
  const open = state.programOpen || !!state.homeDay || !near;
  return `<div class="g3-program ${open ? "is-open" : ""} ${near ? "has-near" : ""}">
      ${near ? `<div class="g3-program-glance">
        <div class="programme-head"><h2 class="section-title" id="g3-today-title">Today’s program</h2></div>
        <div id="g3-near">${near}</div>
        <button type="button" class="g3-program-toggle" data-g3-program aria-expanded="${open}" aria-controls="g3-program-full">${open ? "Hide the full program" : "See the full program"} ${G3_ICONS.down}</button>
      </div>` : ""}
      <div class="g3-program-full" id="g3-program-full">${programmeHtml()}</div>
    </div>`;
}

/* ---------------------------- V3 sheets ---------------------------- */
/* One <dialog>: a bottom sheet on phones, a side panel on wide screens.
   Closing returns focus to whatever opened it. */
let g3Opener = null;
function g3SheetShellHtml(){
  return `<dialog class="g3-sheet" id="g3-sheet" aria-labelledby="g3-sheet-title"><div class="g3-sheet-inner">
      <div class="g3-sheet-grip" aria-hidden="true"></div>
      <div class="g3-sheet-head"><div><p class="g3-sheet-kicker" id="g3-sheet-kicker"></p><h2 class="g3-sheet-title" id="g3-sheet-title"></h2></div>
      <button type="button" class="g3-sheet-close" data-g3-close aria-label="Close">${G3_ICONS.close}</button></div>
      <div class="g3-sheet-body" id="g3-sheet-body"></div>
    </div></dialog>`;
}
function g3OpenSheet(kicker, title, body, opener, accent){
  const dlg = document.getElementById("g3-sheet");
  if(!dlg) return;
  g3Opener = opener || document.activeElement;
  dlg.setAttribute("data-accent", accent || "default");
  document.getElementById("g3-sheet-kicker").textContent = kicker || "";
  document.getElementById("g3-sheet-kicker").hidden = !kicker;
  document.getElementById("g3-sheet-title").textContent = title;
  document.getElementById("g3-sheet-body").innerHTML = body;
  if(!dlg.open){ dlg.showModal(); document.documentElement.classList.add("g3-locked"); }
  dlg.querySelector(".g3-sheet-body").scrollTop = 0;
  dlg.querySelector("[data-g3-close]").focus({preventScroll:true});
}
function g3CloseSheet(){
  const dlg = document.getElementById("g3-sheet");
  if(dlg && dlg.open) dlg.close();
}
function wireG3Sheet(){
  const dlg = document.getElementById("g3-sheet");
  if(!dlg) return;
  dlg.addEventListener("close", ()=>{
    document.documentElement.classList.remove("g3-locked");
    const o = g3Opener; g3Opener = null;
    if(o && document.contains(o)) o.focus({preventScroll:true});
    else { const key = o && o.getAttribute && o.getAttribute("data-return-key"); if(key) focusReturnKey(key); }
  });
  dlg.addEventListener("click", (e)=>{ if(e.target === dlg) g3CloseSheet(); });
}
function sheetRow(label, html){ return `<div class="g3-row"><dt>${esc(label)}</dt><dd>${html}</dd></div>`; }
function g3VenueSheet(venueId, opener){
  const v = venueOf(venueId);
  if(!v) return;
  const t = now().getTime();
  const here = guestEvents().filter(e=>e.venueId === v.id);
  const shuttles = allTransportation().filter(s=>isGuestFacingTransportation(s) && (s.destinationVenueId === v.id || s.pickupVenueId === v.id) && new Date(s.departureTime).getTime() > t - 60*60000);
  const directions = venueHasUsableAddress(v)
    ? `<a class="g3-primary is-block" href="https://maps.google.com/?q=${encodeURIComponent(v.address)}" target="_blank" rel="noopener">Open in Maps ${UI_ICONS.arrow}<span class="visually-hidden"> (opens in a new tab)</span></a>`
    : `<p class="g3-note">Map links are off in this demo because the addresses are fictional. On a real wedding site this opens your maps app.</p>`;
  const body = `<dl class="g3-rows">
      ${v.address ? sheetRow("Address", `<span class="g3-strong">${esc(v.address)}</span>`) : ""}
      ${v.parking ? sheetRow("Parking", esc(v.parking)) : ""}
      ${shuttles.map(s=>sheetRow("Shuttle", `<span class="g3-strong">${fmtTime(s.departureTime)} from ${esc(venueOf(s.pickupVenueId)?.name || "the lobby")}</span>${s.guestInstructions ? `<span>${esc(s.guestInstructions)}</span>` : ""}`)).join("")}
      ${v.arrivalNote ? sheetRow("When you arrive", esc(v.arrivalNote)) : ""}
      ${here.length ? sheetRow("Here", here.map(e=>`<span>${esc(e.title)} · ${esc(fmtDate(e.startTime,{weekday:'short'}))} ${fmtTime(e.startTime)}</span>`).join("")) : ""}
    </dl>${directions}`;
  g3OpenSheet("Getting there", v.name, body, opener, eventAccentKey(here[0]));
}
function g3MomentSheet(itemId, opener){
  const it = tlItem(itemId);
  if(!it) return;
  const e = ev(it.eventId);
  const v = e ? venueOf(e.venueId) : null;
  const curr = isGuestMomentCurrent(it), past = !curr && now().getTime() >= spanEndOf(it);
  const subs = Array.isArray(it.guestSubMoments) && it.guestSubMoments.length ? `<h3 class="g3-sub">The order of events</h3><ol class="g3-list">${it.guestSubMoments.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>` : "";
  const body = `<p class="g3-sheet-when">${curr ? '<span class="tag tag-now">Now</span> ' : past ? '<span class="tag tag-past">Earlier</span> ' : ""}${esc(fmtDate(it.time,{weekday:'long'}))} · ${momentRangeLabel(it)}${!curr && !past && countdownLabel(it.time) && isSameDay(new Date(it.time), now()) ? ` · ${countdownLabel(it.time)}` : ""}</p>
      ${it.guestNote ? `<p class="g3-sheet-lede">${esc(it.guestNote)}</p>` : ""}
      ${subs}
      ${v ? `<div class="g3-sheet-venue">${venueButtonHtml(v, "sheet-venue")}</div>` : ""}
      ${e ? `<a class="g3-secondary" href="${routeHash({view:'timeline', eventId:e.id})}" data-route-event="${esc(e.id)}" data-g3-close-first>The full ${esc(e.title)} schedule ${UI_ICONS.arrow}</a>` : ""}`;
  g3OpenSheet(e ? e.title : "", displayTitle(it), body, opener, eventAccentKey(e));
}
function g3EventSheet(eventId, opener){
  const e = ev(eventId);
  if(!e) return;
  const v = venueOf(e.venueId);
  const items = guestTimelineForEvent(e.id);
  const body = `<p class="g3-sheet-when">${esc(fmtDate(e.startTime,{weekday:'long',month:'long',day:'numeric'}))} · ${eventRangeLabel(e)}</p>
      <p class="g3-sheet-lede">${esc(guestEventLine(e))}</p>
      ${items.length ? `<h3 class="g3-sub">What happens</h3><ol class="g3-list is-timed">${items.slice(0,6).map(it=>`<li><span>${fmtTime(it.time)}</span>${esc(displayTitle(it))}</li>`).join("")}</ol>` : ""}
      ${v ? `<div class="g3-sheet-venue">${venueButtonHtml(v, "sheet-venue")}</div>` : ""}
      <a class="g3-secondary" href="${routeHash({view:'timeline', eventId:e.id})}" data-route-event="${esc(e.id)}" data-g3-close-first>The full ${esc(e.title)} schedule ${UI_ICONS.arrow}</a>`;
  g3OpenSheet(relativeDayPhrase(e.startTime), e.title, body, opener, eventAccentKey(e));
}
function g3DemoSheet(opener){
  const cur = state.simDate ? localDateTimeValue(now()) : "";
  const groups = [...new Set(GUEST_DEMO_PRESETS.map(p=>p.group))];
  const body = `<p class="g3-sheet-lede">Jump to a moment of the weekend. The Ops demo has the same list, so you can compare both views.</p>
      ${groups.map(g=>`<div class="g3-demo-group"><h3 class="g3-sub">${esc(g)}</h3><div class="g3-demo-moments">${GUEST_DEMO_PRESETS.filter(p=>p.group===g).map(p=>`<button type="button" class="g3-demo-moment ${p.value===cur?'is-on':''}" data-demo-at="${p.value}" ${p.value===cur?'aria-current="true"':''}><span class="g3-demo-time">${esc(fmtTime(new Date(p.value)))}</span>${esc(p.label)}</button>`).join("")}</div></div>`).join("")}
      <h3 class="g3-sub"><label for="guest-demo-custom">Or pick a date and time</label></h3>
      <div class="g3-demo-custom"><input id="guest-demo-custom" type="datetime-local" value="${localDateTimeValue(now())}"><button class="btn" id="guest-demo-apply" type="button">Go</button></div>
      <div class="g3-demo-foot"><button class="btn" id="guest-demo-live" type="button" ${state.simDate ? "" : "disabled"}>Use the real time</button>${opsMomentLink()}</div>`;
  g3OpenSheet("Demo clock", state.simDate ? `${fmtDate(now(),{weekday:'long',month:'short',day:'numeric'})}, ${fmtTime(now())}` : "Real time", body, opener);
  wireGuestDemoClock();
}
function g3ClockChipHtml(){
  if(!isPreviewMode()) return "";
  return `<button type="button" class="g3-clock" data-g3-clock data-return-key="g3-clock" aria-haspopup="dialog">${G3_ICONS.clock}<span class="g3-clock-text"><span class="g3-clock-label">Demo</span> ${state.simDate ? `${esc(fmtDate(now(),{weekday:'short'}))} ${esc(fmtTime(now()))}` : "Real time"}</span><span class="visually-hidden">: change the demo clock</span></button>`;
}
function wireG3Interactions(){
  document.addEventListener("click", (e)=>{
    if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const t = e.target.closest("[data-g3-venue],[data-g3-moment],[data-g3-event],[data-g3-clock],[data-g3-close],[data-g3-program],[data-g3-find-table],[data-g3-close-first]");
    if(!t) return;
    const inSheet = !!t.closest("#g3-sheet");
    const opener = inSheet ? g3Opener : t;
    if(t.hasAttribute("data-g3-close")){ g3CloseSheet(); return; }
    if(t.hasAttribute("data-g3-close-first")){ g3Opener = null; g3CloseSheet(); return; } // the route link itself is handled by wireGlobalNavigation
    if(t.hasAttribute("data-g3-venue")){ e.preventDefault(); g3VenueSheet(t.getAttribute("data-g3-venue"), opener); return; }
    if(t.hasAttribute("data-g3-moment")){ e.preventDefault(); g3MomentSheet(t.getAttribute("data-g3-moment"), opener); return; }
    if(t.hasAttribute("data-g3-event")){ e.preventDefault(); g3EventSheet(t.getAttribute("data-g3-event"), opener); return; }
    if(t.hasAttribute("data-g3-clock")){ e.preventDefault(); g3DemoSheet(t); return; }
    if(t.hasAttribute("data-g3-program")){
      e.preventDefault();
      state.programOpen = !state.programOpen;
      const wrap = t.closest(".g3-program");
      wrap.classList.toggle("is-open", state.programOpen);
      t.setAttribute("aria-expanded", String(state.programOpen));
      t.firstChild.textContent = state.programOpen ? "Hide the full program " : "See the full program ";
      if(state.programOpen){ requestAnimationFrame(()=>placeDayInk(false)); }
      return;
    }
    if(t.hasAttribute("data-g3-find-table")){
      e.preventDefault();
      navigate({view:"seating"}, {returnKey:"g3-primary"});
      document.querySelector("#guest-view-seating .seat-input")?.focus({preventScroll:true});
      return;
    }
  }, true); // capture: runs before wireGlobalNavigation's handler
}

/* ---------------------------- Program (Home, below the answer) ---------------------------- */
function momentRowHtml(item, opts){
  const o = opts || {};
  const current = isGuestMomentCurrent(item);
  const past = !current && now().getTime() >= spanEndOf(item);
  const title = o.stripSide ? vidhiStripSidePrefix(displayTitle(item)) : displayTitle(item);
  const subs = Array.isArray(item.guestSubMoments) && item.guestSubMoments.length
    ? `<details class="moment-more"><summary>See the order of events</summary><ol>${item.guestSubMoments.map(s=>`<li>${esc(s)}</li>`).join("")}</ol></details>` : "";
  return `<li class="moment ${current?'is-current':''} ${past?'is-past':''}" data-clock-moment="${esc(item.id)}">
      <span class="moment-time">${esc(displayTimeLabel(item))}</span>
      <span class="moment-mark" aria-hidden="true"></span>
      <span class="moment-body"><span class="moment-title">${esc(title)}</span>${current ? '<span class="moment-state">Now</span>' : (past ? '<span class="visually-hidden"> (earlier)</span>' : "")}${subs}</span>
    </li>`;
}
function programmeEventHtml(e){
  const venue = venueOf(e.venueId);
  const st = eventStatus(e);
  const items = guestTimelineForEvent(e.id);
  return `<article class="prog-event is-${st}" data-accent="${eventAccentKey(e)}">
      <a class="prog-event-head" href="${routeHash({view:'timeline', eventId:e.id})}" data-route-event="${e.id}" data-return-key="prog-${e.id}">
        <span class="prog-event-time">${fmtTime(e.startTime)}</span>
        <span class="prog-event-copy"><span class="prog-event-title">${esc(e.title)} ${st === "live" ? '<span class="tag tag-now">Live</span>' : st === "past" ? '<span class="tag tag-past">Ended</span>' : ""}</span><span class="prog-event-meta">${venue ? esc(venue.name) : "Venue TBD"} · until ${fmtTime(e.endTime)}</span></span>
        <span class="prog-event-art" aria-hidden="true">${motifSvg(artKey(e),"is-mini")}</span>
      </a>
      ${items.length ? `<ol class="moments">${items.map(it=>momentRowHtml(it, {stripSide: e.id === VIDHI_EVENT_ID})).join("")}</ol>` : `<p class="prog-empty">Schedule details coming soon.</p>`}
    </article>`;
}
function dayStripHtml(selected){
  const days = guestDayGroups();
  const home = defaultProgrammeDay();
  const tk = todayKey();
  return `<div class="day-strip" role="tablist" aria-label="Choose a day"><span class="day-ink" aria-hidden="true"></span>
      <button type="button" role="tab" class="day-chip is-all" data-day="${HOME_DAY_ALL}" aria-selected="${selected===HOME_DAY_ALL}" ${selected===HOME_DAY_ALL?'tabindex="0"':'tabindex="-1"'}><span class="day-chip-dow">All</span><span class="day-chip-num">${days.length}</span><span class="day-chip-sub">days</span></button>
      ${days.map(d=>`<button type="button" role="tab" class="day-chip ${d.id===tk?'is-today':''}" data-day="${d.id}" aria-selected="${selected===d.id}" ${selected===d.id?'tabindex="0"':'tabindex="-1"'} ><span class="visually-hidden">${esc(dayLabelLong(d.id))}${d.id===tk?' (today)':''}: </span><span class="day-chip-dow">${esc(dayLabelShort(d.id))}</span><span class="day-chip-num">${esc(dayNum(d.id))}</span><span class="day-chip-dots" aria-hidden="true">${d.events.map(e=>`<span data-accent="${eventAccentKey(e)}"></span>`).join("")}</span><span class="day-chip-sub">${d.id===tk ? "Today" : d.events.length+" event"+(d.events.length===1?"":"s")}</span></button>`).join("")}
    </div>
    ${selected !== home ? `<button type="button" class="back-to-today" data-day="${home}">${UI_ICONS.back} Back to ${home === HOME_DAY_ALL ? "the whole weekend" : (home === tk ? "today" : esc(dayLabelShort(home)))}</button>` : ""}`;
}
/* The ink pill glides between day chips instead of jumping. */
function placeDayInk(animate){
  const strip = document.querySelector(".day-strip");
  const ink = strip?.querySelector(".day-ink");
  const sel = strip?.querySelector('.day-chip[aria-selected="true"]');
  if(!ink || !sel) return;
  ink.classList.toggle("is-animated", !!animate && !reducedMotion());
  ink.style.setProperty("--ink-x", `${sel.offsetLeft}px`);
  ink.style.setProperty("--ink-w", `${sel.offsetWidth}px`);
  ink.style.setProperty("--ink-h", `${sel.offsetHeight}px`);
  ink.classList.add("is-placed");
}
let lastInkX = null;
function programmeHtml(){
  const selected = state.homeDay || defaultProgrammeDay();
  const days = guestDayGroups();
  const shown = selected === HOME_DAY_ALL ? days : days.filter(d=>d.id === selected);
  const tk = todayKey();
  return `<section class="programme" id="programme" aria-labelledby="programme-title">
      <div class="programme-head">
        <h2 class="section-title" id="programme-title">${selected === HOME_DAY_ALL ? "The weekend" : (selected === tk ? "Today’s program" : esc(dayLabelLong(selected)))}</h2>
        <a class="section-link" href="#/schedule" data-route-schedule>Full schedule ${UI_ICONS.arrow}</a>
      </div>
      ${dayStripHtml(selected)}
      <div class="programme-days ${navDirection>0?'enter-right':navDirection<0?'enter-left':''}" id="programme-days">
        ${shown.map(d=>`<div class="prog-day">
            ${selected === HOME_DAY_ALL ? `<h3 class="prog-day-label">${esc(dayLabelLong(d.id))}${d.id===tk?' <span class="tag">Today</span>':''}</h3>` : ""}
            ${selected === HOME_DAY_ALL
              ? `<ul class="prog-compact">${d.events.map(e=>`<li><a href="${routeHash({view:'timeline', eventId:e.id})}" data-route-event="${e.id}" data-return-key="prog-${e.id}" data-accent="${eventAccentKey(e)}" class="prog-compact-row is-${eventStatus(e)}"><span class="prog-event-time">${fmtTime(e.startTime)}</span><span class="prog-event-copy"><span class="prog-event-title">${esc(e.title)} ${eventStatus(e)==="live"?'<span class="tag tag-now">Live</span>':''}</span><span class="prog-event-meta">${esc(venueOf(e.venueId)?.name || "Venue TBD")}</span></span><span class="prog-event-art" aria-hidden="true">${motifSvg(artKey(e),"is-mini")}</span></a></li>`).join("")}</ul>`
              : d.events.map(programmeEventHtml).join("")}
          </div>`).join("")}
      </div>
    </section>`;
}

function hashtagHtml(){
  const hashtag = data.wedding.hashtag;
  if(!hashtag) return "";
  return `<section class="hashtag" aria-labelledby="hashtag-title">
      <div class="hashtag-copy">
        <h2 class="section-title" id="hashtag-title">Share your photos</h2>
        <p class="hashtag-tag" data-hashtag-text>${esc(hashtag)}</p>
        <dl class="hashtag-key" aria-label="Behind our hashtag"><div><dt>A</dt><dd>Anika</dd></div><div><dt>J</dt><dd>Jay</dd></div><div><dt>Ever</dt><dd>One shared journey</dd></div><div><dt>27</dt><dd>2027 demo</dd></div></dl>
      </div>
      <button type="button" class="copy-btn" data-copy-hashtag aria-label="Copy ${esc(hashtag)}"><span class="copy-btn-idle">${UI_ICONS.copy} Copy</span><span class="copy-btn-done">${UI_ICONS.check} Copied</span></button>
    </section>`;
}

/* ---------------------------- Ceremony guide (the brochure) ---------------------------- */
/* V1 linked to a PDF that was never part of the build. The guide is now a
   page of the app: readable on a phone in the sun, printable at home, and
   during the ceremony it follows along, marking the ritual happening now.
   Times line up with the Ops run of show for the same morning. */
const GUIDE_DAY = "2027-06-12";
const GUIDE_RITUALS = [
  {at:"09:00", name:"Baraat", gloss:"The groom’s procession", text:"Jay arrives with his family to music and the dhol. Everyone is welcome to dance him in; the procession sets its own pace.", look:"Keep to the sides of the drive so the procession can pass."},
  {at:"09:45", name:"Milni & Ponkhvu", gloss:"Welcome at the door", text:"The two families meet and embrace. Anika’s mother greets Jay with a small blessing and, by tradition, playfully tries to catch his nose.", look:"Watch the doorway. It is quick and usually draws a laugh."},
  {at:"10:15", name:"Ganesh Pooja", gloss:"A beginning without obstacles", text:"A short prayer to Ganesh opens the ceremony under the mandap.", look:"Find a seat. The ceremony itself begins here."},
  {at:"10:55", name:"Kanya Aagman", gloss:"The bride’s entrance", text:"Anika is brought to the mandap by her maternal uncles. Guests stand as she enters.", look:"Rise when the music changes."},
  {at:"11:00", name:"Jaimala", gloss:"Exchange of garlands", text:"Anika and Jay garland each other, accepting one another before everyone present.", look:"Cousins sometimes lift the couple so the other can’t reach."},
  {at:"11:10", name:"Kanyadaan", gloss:"A blessing from her parents", text:"Anika’s parents place her hand in Jay’s and give their blessing to the marriage.", look:"One of the quietest moments of the morning."},
  {at:"11:20", name:"Hasta Melap", gloss:"Hands joined, knot tied", text:"Their hands are joined and their scarves are knotted together, a symbol of the bond.", look:"Look for the knot; it stays tied through the pheras."},
  {at:"11:30", name:"Mangal Phera", gloss:"Four circles of the fire", text:"Four rounds of the sacred fire, one for each aim of a shared life: duty, prosperity, love and liberation.", look:"Count the rounds. Phones down if you can; our photographers have it."},
  {at:"11:40", name:"Saptapadi", gloss:"Seven steps, seven promises", text:"Seven steps taken together, each with a promise about the life they are beginning.", look:"Each step is marked with a small mound of rice."},
  {at:"11:48", name:"Sindoor & Mangalsutra", gloss:"Marks of marriage", text:"Jay places sindoor in Anika’s hair parting and ties the mangalsutra around her neck.", look:"This is the moment they are married."},
  {at:"11:52", name:"Aashirwad", gloss:"Blessings", text:"Elders bless the couple and guests shower them with rice and petals.", look:"Petals are handed out along the aisle just before."},
  {at:"12:00", name:"Lunch & group photos", gloss:"Photographs by group number", text:"Lunch is served. Photos are taken by group; your group number is on the wedding page.", look:"Listen for your group number."},
  {at:"13:30", name:"Vidai", gloss:"Farewell to the bride", text:"A joyful, tearful send-off as Anika leaves with her new family.", look:"Gather near the entrance at 1:30 PM."}
];
const GUIDE_SPOTS = [
  {id:"nose", text:"Jay’s nose gets caught at the door"},
  {id:"shoes", text:"Someone hides the groom’s shoes"},
  {id:"lift", text:"A cousin lifts the bride during Jaimala"},
  {id:"knot", text:"The scarves are knotted together"},
  {id:"rounds", text:"All four rounds of the fire"},
  {id:"petals", text:"The rice and petal shower"}
];
const GUIDE_STORE = "wos_guest_guide_spotted";
function guideTime(r){ return new Date(`${GUIDE_DAY}T${r.at}:00`); }
function guideCurrentIndex(){
  const t = now().getTime();
  const start = guideTime(GUIDE_RITUALS[0]).getTime(), end = new Date(`${GUIDE_DAY}T14:00:00`).getTime();
  if(t < start || t >= end) return -1;
  let idx = -1;
  GUIDE_RITUALS.forEach((r,i)=>{ if(guideTime(r).getTime() <= t) idx = i; });
  return idx;
}
function guideSpotted(){
  try{ return new Set(JSON.parse(localStorage.getItem(GUIDE_STORE) || "[]")); }catch(e){ return new Set(); }
}
function guideRitualsHtml(){
  const cur = guideCurrentIndex();
  return GUIDE_RITUALS.map((r,i)=>`<li class="rite ${i===cur?'is-current':''} ${cur>=0 && i<cur?'is-past':''}" data-guide-rite="${i}" id="rite-${i}">
      <span class="rite-time">${fmtTime(guideTime(r))}</span>
      <span class="rite-mark" aria-hidden="true"></span>
      <div class="rite-body"><h3 class="rite-name">${esc(r.name)} ${i===cur?'<span class="tag tag-now">Now</span>':''}</h3><p class="rite-gloss">${esc(r.gloss)}</p><p class="rite-text">${esc(r.text)}</p><p class="rite-look"><span>Look for</span> ${esc(r.look)}</p></div>
    </li>`).join("");
}
function renderGuideView(el){
  const spotted = guideSpotted();
  const cur = guideCurrentIndex();
  const wedding = ev("event_wedding");
  const venue = wedding ? venueOf(wedding.venueId) : null;
  el.innerHTML = `
    ${guestPreviewLabelHtml()}
    <article class="guide" data-accent="wedding">
      <header class="guide-cover">
        <div class="guide-cover-art" aria-hidden="true">${motifSvg("wedding")}</div>
        <p class="page-kicker">The ceremony guide</p>
        <h1 class="page-title">${coupleTitleHtml()}</h1>
        <p class="guide-dek">Saturday, June 12 · ${esc(venue ? venue.name : "")}<br>How to follow a Gujarati Hindu wedding, ritual by ritual.</p>
        <div class="guide-actions">
          ${cur >= 0 ? `<a class="btn is-accent" href="#rite-${cur}" data-guide-jump="${cur}"><span class="live-dot" aria-hidden="true"></span>Jump to now: ${esc(GUIDE_RITUALS[cur].name)}</a>` : ""}
          <button type="button" class="btn" data-guide-print>${UI_ICONS.print} Print or save as PDF</button>
        </div>
      </header>
      <section class="guide-section" aria-labelledby="guide-before"><h2 class="section-title" id="guide-before">Before you arrive</h2>
        <ul class="guide-tips">
          <li><strong>Arrive by 8:45 AM.</strong> Breakfast is served from 8:30 and the Baraat starts at 9:00.</li>
          <li><strong>Shoes come off</strong> at the mandap steps. There are racks on both sides.</li>
          <li><strong>Wear color.</strong> Red and white are worn by the couple and their parents; any other color is welcome.</li>
          <li><strong>The ceremony runs about two hours.</strong> Water and fans are by the seating; come and go between rituals.</li>
        </ul>
      </section>
      <section class="guide-section" aria-labelledby="guide-order"><h2 class="section-title" id="guide-order">The order of the morning</h2>
        <ol class="rites" id="guide-rites">${guideRitualsHtml()}</ol>
      </section>
      <section class="guide-section guide-story" aria-labelledby="guide-us"><h2 class="section-title" id="guide-us">Getting to know us</h2>
        <p>We met in a queue for the last two tickets to a sold-out concert and agreed to split them. Seven years, three cities and one very patient dog later, here we are. <em>(A fictional story for a fictional couple.)</em></p>
      </section>
      <section class="guide-section guide-spot" aria-labelledby="guide-fun"><h2 class="section-title" id="guide-fun">A little fun · spot them all</h2>
        <ul class="spot-list">${GUIDE_SPOTS.map(s=>`<li><label class="spot"><input type="checkbox" data-spot="${s.id}" ${spotted.has(s.id)?"checked":""}><span class="spot-box" aria-hidden="true">${UI_ICONS.check}</span><span>${esc(s.text)}</span></label></li>`).join("")}</ul>
        <p class="spot-done" data-spot-done ${spotted.size === GUIDE_SPOTS.length ? "" : "hidden"}>You didn’t miss a thing.</p>
      </section>
      <footer class="guide-foot"><a class="back-link" href="#/schedule/event_wedding" data-route-event="event_wedding">${UI_ICONS.back} Wedding ceremony schedule</a></footer>
    </article>`;
  el.querySelector("[data-guide-print]")?.addEventListener("click", ()=>window.print());
  el.querySelector("[data-guide-jump]")?.addEventListener("click", e=>{
    e.preventDefault();
    const rite = document.getElementById(`rite-${e.currentTarget.getAttribute("data-guide-jump")}`);
    rite?.scrollIntoView({block:"center", behavior: reducedMotion() ? "auto" : "smooth"});
    rite?.classList.add("is-returned"); setTimeout(()=>rite?.classList.remove("is-returned"), 1400);
  });
  el.querySelectorAll("[data-spot]").forEach(box=>box.addEventListener("change", ()=>{
    const set = guideSpotted();
    if(box.checked) set.add(box.getAttribute("data-spot")); else set.delete(box.getAttribute("data-spot"));
    try{ localStorage.setItem(GUIDE_STORE, JSON.stringify([...set])); }catch(e){}
    const done = set.size === GUIDE_SPOTS.length;
    const msg = el.querySelector("[data-spot-done]");
    if(msg){ const was = msg.hidden; msg.hidden = !done; if(done && was) petalBurst(msg); }
  }));
}

/* ---------------------------- Shell ---------------------------- */
function guestPreviewLabelHtml(){
  /* V3: the demo clock lives in the header chip (g3ClockChipHtml), so the
     page body no longer carries a preview flag. */
  return "";
}
function opsMomentLink(){
  /* On the portfolio, Guest and Ops sit side by side under /demos/. The link
     carries only a timestamp; nothing from this browser goes with it. */
  if(!state.simDate || !/\/demos\/wedding-guest(?:\.html)?\/?$/.test(location.pathname)) return "";
  return `<a class="demo-clock-ops" href="${location.pathname.replace(/wedding-guest(\.html)?\/?$/, "wedding-ops$1")}?at=${encodeURIComponent(localDateTimeValue(now()))}">See this moment in Ops ${UI_ICONS.arrow}</a>`;
}
function wireGuestDemoClock(){
  if(!isPreviewMode()) return;
  const preset = document.getElementById("guest-demo-preset");
  const custom = document.getElementById("guest-demo-custom");
  function setDemo(value){
    if(!value) return;
    const d = new Date(value);
    if(Number.isNaN(d.getTime())) return;
    state.simDate = d;
    try{ localStorage.setItem(LS_KEYS.SIM_DATE, d.toISOString()); }catch(e){}
    rerenderAll();
  }
  preset?.addEventListener("change", ()=>setDemo(preset.value));
  document.querySelectorAll("[data-demo-at]").forEach(b=>b.addEventListener("click", ()=>setDemo(b.getAttribute("data-demo-at"))));
  document.getElementById("guest-demo-apply")?.addEventListener("click", ()=>setDemo(custom.value));
  document.getElementById("guest-demo-live")?.addEventListener("click", ()=>{
    state.simDate = null;
    try{ localStorage.setItem(LS_KEYS.SIM_DATE, "real"); }catch(e){}
    rerenderAll();
  });
}
function rerenderAll(){
  /* A new demo time redraws everything; the sheet closes and focus goes back
     to the clock in the header, which now shows the new time. */
  g3Opener = null;
  g3CloseSheet();
  renderShell(); renderActiveView();
  document.querySelector("[data-g3-clock]")?.focus({preventScroll:true});
  const status = document.getElementById("guest-live-status");
  if(status) status.textContent = state.simDate ? `Demo clock set to ${fmtDate(now(),{weekday:'long'})}, ${fmtTime(now())}` : "Demo clock set to the real time";
}
const NAV = [
  {view:"home", href:"#/", label:"Today", labelBefore:"Home", icon:"home", attr:"data-route-home"},
  {view:"timeline", href:"#/schedule", label:"Schedule", icon:"schedule", attr:"data-route-schedule"},
  {view:"seating", href:"#/seating", label:"Seating", icon:"seat", attr:"data-route-seating"},
  {view:"guide", href:"#/guide", label:"Guide", icon:"guide", attr:"data-route-guide"}
];
function navLabel(n){ return n.labelBefore && getPhase() !== "week" ? n.labelBefore : n.label; }
function renderGuestShell(){
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="guest-app ${guestThemeClass()}" data-sky="${skyPhase()}">
      <a class="skip-link" href="#guest-main">Skip to content</a>
      <header class="guest-header">
        <div class="guest-header-inner">
          <a class="monogram" href="#/" data-route-home>${coupleMonogram()}<span class="visually-hidden">, home</span></a>
          <nav class="guest-nav" aria-label="Wedding website">
            ${NAV.map(n=>`<a class="nav-link" href="${n.href}" ${n.attr} data-nav="${n.view}">${esc(navLabel(n))}</a>`).join("")}
          </nav>
          ${g3ClockChipHtml()}
          <span class="header-date">${esc(fmtDate(weddingWeekBounds().start+"T12:00:00",{month:'short',day:'numeric'}))}–${esc(fmtDate(weddingWeekBounds().end+"T12:00:00",{day:'numeric'}))}</span>
        </div>
      </header>
      ${guestInstallBannerHtml()}
      <main id="guest-main" tabindex="-1">
        <div id="guest-view-home" class="guest-view"></div>
        <div id="guest-view-timeline" class="guest-view"></div>
        <div id="guest-view-seating" class="guest-view"></div>
        <div id="guest-view-guide" class="guest-view"></div>
      </main>
      <footer class="guest-footer">
        ${isGuestStandalone() ? `<button type="button" class="btn" data-refresh-guest>Refresh latest schedule</button>` : ""}
        <div class="footer-seal" aria-hidden="true">${motifSvg("countdown","is-mini")}</div>
        <div class="footer-mark">${esc(data.wedding.coupleNames)}</div>
        <div class="footer-date">${fmtDate(weddingWeekBounds().start+"T00:00:00",{month:'long', year:'numeric'})} · ${esc(data.wedding.city || "")}</div>
      </footer>
      <nav class="tabbar" aria-label="Wedding website, quick">
        ${NAV.map(n=>`<a class="tab" href="${n.href}" ${n.attr} data-nav="${n.view}">${UI_ICONS[n.icon]}<span>${esc(navLabel(n))}</span></a>`).join("")}
      </nav>
      <div class="sr-status visually-hidden" aria-live="polite" id="guest-live-status"></div>
      ${g3SheetShellHtml()}
    </div>`;
  updateShellChrome();
  wireGuestShellEvents();
}
function updateShellChrome(){
  applyGuestTheme();
  applySky();
  document.querySelectorAll("[data-nav]").forEach(link=>{
    const active = link.getAttribute("data-nav") === state.guestView;
    link.classList.toggle("active", active);
    if(active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
}
function wireGuestShellEvents(){
  document.querySelector('[data-dismiss-install]')?.addEventListener('click', (event)=>{
    installBannerDismissed = true;
    try { localStorage.setItem('wedding_guest_install_dismissed', '1'); } catch(e) {}
    event.currentTarget.closest('.guest-install-banner').remove();
  });
  document.querySelector('[data-refresh-guest]')?.addEventListener('click', ()=>window.location.reload());
  wireG3Sheet();
}
/* The tab bar steps aside while the on-screen keyboard is up, so a name
   search keeps the whole visible area. */
function watchKeyboard(){
  const vv = window.visualViewport;
  if(!vv) return;
  const check = ()=>{
    const open = window.innerHeight - vv.height > 140 && document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    document.documentElement.classList.toggle("kb-open", !!open);
  };
  vv.addEventListener("resize", check);
  document.addEventListener("focusout", ()=>setTimeout(check, 120));
}
function wireGlobalNavigation(){
  document.addEventListener("click", (e)=>{
    if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const t = e.target.closest("[data-route-home],[data-route-schedule],[data-route-seating],[data-route-guide],[data-route-event],[data-day],[data-day-jump],[data-route-back],[data-copy-hashtag]");
    if(!t || !document.querySelector(".guest-app")) return;
    if(t.hasAttribute("data-copy-hashtag")){ e.preventDefault(); copyHashtagWithAck(t); return; }
    e.preventDefault();
    if(t.hasAttribute("data-day") || t.hasAttribute("data-day-jump")){
      const target = t.getAttribute("data-day") || t.getAttribute("data-day-jump");
      const days = [HOME_DAY_ALL, ...guestDayGroups().map(d=>d.id)];
      const from = days.indexOf(state.homeDay || defaultProgrammeDay());
      const to = days.indexOf(target);
      state.keepScroll = true;
      pendingFocusKey = null;
      navigate({view:"home", day: target === defaultProgrammeDay() ? null : target}, {replace: !t.hasAttribute("data-day-jump"), direction: Math.sign(to - from)});
      placeDayInk(true);
      const chip = document.querySelector(`.day-chip[data-day="${CSS.escape(target)}"]`);
      if(t.hasAttribute("data-day-jump")) document.getElementById("programme")?.scrollIntoView({block:"start", behavior: reducedMotion() ? "auto" : "smooth"});
      chip?.focus({preventScroll:true});
      const status = document.getElementById("guest-live-status");
      if(status) status.textContent = `Showing ${target === HOME_DAY_ALL ? "the whole weekend" : dayLabelLong(target)}`;
      return;
    }
    if(t.hasAttribute("data-route-back")){ goBackTo({view:"timeline", eventId:null}, t.getAttribute("data-route-back")); return; }
    if(t.hasAttribute("data-route-event")) { navigate({view:"timeline", eventId:t.getAttribute("data-route-event")}, {returnKey: t.getAttribute("data-return-key")}); return; }
    if(t.hasAttribute("data-route-schedule")) { navigate({view:"timeline", eventId:null}); return; }
    if(t.hasAttribute("data-route-seating")) { navigate({view:"seating"}); return; }
    if(t.hasAttribute("data-route-guide")) { navigate({view:"guide"}, {returnKey: t.getAttribute("data-return-key")}); return; }
    if(t.hasAttribute("data-route-home")) { navigate({view:"home", day:null}); return; }
  });
  document.addEventListener("keydown", (e)=>{
    const chip = e.target.closest && e.target.closest(".day-chip");
    if(!chip || !["ArrowLeft","ArrowRight","Home","End"].includes(e.key)) return;
    const chips = [...document.querySelectorAll(".day-chip")];
    const i = chips.indexOf(chip);
    const j = e.key === "Home" ? 0 : e.key === "End" ? chips.length-1 : Math.max(0, Math.min(chips.length-1, i + (e.key === "ArrowRight" ? 1 : -1)));
    e.preventDefault();
    chips[j].click();
  });
  window.addEventListener("popstate", ()=>applyRoute(true));
  window.addEventListener("resize", ()=>placeDayInk(false));
}
let navStackDepth = 0;
function goBackTo(route, focusKey){
  if(navStackDepth > 0){ history.back(); return; }
  pendingFocusKey = focusKey || null;
  navigate(route, {replace:true});
}
async function copyHashtagWithAck(btn){
  await copyHashtag(btn.closest(".hashtag") || btn);
  btn.classList.add("is-done");
  petalBurst(btn);
  clearTimeout(btn._ackTimer);
  btn._ackTimer = setTimeout(()=>btn.classList.remove("is-done"), 2200);
}

/* ---------------------------- Views ---------------------------- */
const VIEW_IDS = {home:"guest-view-home", timeline:"guest-view-timeline", seating:"guest-view-seating", guide:"guest-view-guide"};
function renderGuestActiveView(){
  document.querySelectorAll(".guest-view").forEach(v=>v.classList.remove("active"));
  const el = document.getElementById(VIEW_IDS[state.guestView] || VIEW_IDS.home);
  el.classList.add("active");
  const couple = "Anika & Jay";
  if(state.guestView === "timeline"){
    renderGuestTimeline();
    document.title = (state.guestScheduleEventId ? `${ev(state.guestScheduleEventId).title} · ` : "Schedule · ") + `Wedding Guest View Demo · ${couple}`;
  } else if(state.guestView === "seating"){
    renderSeatingView(el);
    document.title = `Find your table · Wedding Guest View Demo · ${couple}`;
  } else if(state.guestView === "guide"){
    renderGuideView(el);
    document.title = `Ceremony guide · Wedding Guest View Demo · ${couple}`;
  } else {
    renderGuestHome();
    document.title = `Wedding Guest View Demo · ${couple}`;
  }
}
function renderGuestHome(){
  applyGuestTheme();
  const el = document.getElementById("guest-view-home");
  el.innerHTML = `
    <div id="guest-clock-hero">${answerHtml()}</div>
    <div id="guest-clock-programme">${g3ProgramHtml()}</div>
    ${getPhase() === "post" && !memoriesHref() ? "" : hashtagHtml()}`;
  wireSeatFinders(el);
  requestAnimationFrame(()=>placeDayInk(false));
  navDirection = 0;
}
function renderGuestTimeline(){
  applyGuestTheme();
  const el = document.getElementById("guest-view-timeline");
  const eventObj = state.guestScheduleEventId ? ev(state.guestScheduleEventId) : null;
  if(!eventObj){ state.guestScheduleEventId = null; renderGuestSchedulePicker(el); return; }
  renderGuestScheduleForEvent(el, eventObj);
}
function renderGuestSchedulePicker(el){
  const days = guestDayGroups();
  const total = guestEvents().length;
  el.innerHTML = `
    ${guestPreviewLabelHtml()}
    <header class="page-head">
      <p class="page-kicker">${getPhase() === "post" ? "Relive the celebration" : "The schedule"}</p>
      <h1 class="page-title">${total} celebrations, ${days.length} days</h1>
    </header>
    ${days.length ? days.map(day=>`
      <section class="sched-day" aria-labelledby="sched-${day.id}">
        <h2 class="sched-day-label" id="sched-${day.id}">${esc(dayLabelLong(day.id))}${day.id===todayKey()?' <span class="tag">Today</span>':''}</h2>
        <ul class="sched-list">
          ${day.events.map(e=>{
            const st = eventStatus(e);
            const venue = venueOf(e.venueId);
            const n = guestTimelineForEvent(e.id).length;
            return `<li><a class="sched-row is-${st}" href="${routeHash({view:'timeline', eventId:e.id})}" data-route-event="${e.id}" data-return-key="sched-${e.id}" data-guest-schedule-open="${e.id}" data-accent="${eventAccentKey(e)}">
              <span class="sched-time">${fmtTime(e.startTime)}<span class="sched-time-end">– ${fmtTime(e.endTime)}</span></span>
              <span class="sched-copy"><span class="sched-mood">${esc(guestEventMood(e))}${st==="live" ? ' <span class="tag tag-now"><span class="live-dot" aria-hidden="true"></span>Live now</span>' : st==="past" ? ' <span class="tag tag-past">Ended</span>' : ""}</span><span class="sched-title">${esc(e.title)}</span><span class="sched-meta">${venue ? esc(venue.name) : "Venue TBD"} · ${n ? `${n} moment${n===1?'':'s'}` : "Details coming soon"}</span></span>
              <span class="sched-art" aria-hidden="true">${motifSvg(artKey(e),"is-mini")}</span>
            </a></li>`;
          }).join("")}
        </ul>
      </section>`).join("") : `<p class="empty">The schedule will be posted soon — check back closer to the date.</p>`}
    ${hashtagHtml()}`;
}
function guestEventDirectoryHtml(eventId){
  if(eventId === "event_reception"){
    const tables = data.seatingTables || [];
    return `<section class="detail-section" aria-labelledby="dir-title"><h2 class="section-title" id="dir-title">Reception seating</h2>
      ${tables.length ? seatFinderHtml({withList:true}) : `<p class="empty">Details coming soon.</p>`}</section>`;
  }
  if(eventId !== "event_wedding") return "";
  const groups = data.photoGroups || [];
  return `<section class="detail-section" aria-labelledby="dir-title"><h2 class="section-title" id="dir-title">Wedding photo groups</h2>
    <p class="detail-note">After lunch, photos are taken by group. Find yours so you’re ready when it’s called.</p>
    <label class="seat-label" for="guest-directory-search">Find your photo group</label>
    <div class="seat-field"><span class="seat-field-icon">${UI_ICONS.search}</span><input id="guest-directory-search" class="seat-input" type="search" placeholder="Search by name or group" autocomplete="off" enterkeyhint="search"></div>
    <div class="group-list">${groups.map(r=>{
      const parts = /^(Group\s+\d+)\s+[—·]\s+(.+)$/.exec(r.title);
      return `<details class="group-record" data-directory-text="${esc([r.title,...r.names].join(" ").toLowerCase())}"><summary><span>${esc(parts ? parts[1] : r.title)}${parts ? ` <span class="group-family">${esc(parts[2])}</span>` : ""}</span><span class="group-count">${r.names.length} guests</span></summary><ul>${r.names.map(n=>`<li>${esc(n)}</li>`).join("")}</ul></details>`;
    }).join("")}</div>
    <p class="seat-none" data-directory-empty ${groups.length ? "hidden" : ""}>${groups.length ? "No matching names or groups. Try a first name only." : "Details coming soon."}</p>
  </section>`;
}
function wireGuestDirectory(el){
  const input = el.querySelector("#guest-directory-search");
  if(!input) return;
  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    el.querySelectorAll("[data-directory-text]").forEach(row => {
      row.hidden = !row.getAttribute("data-directory-text").includes(query);
      row.open = !!query && !row.hidden;
      if(!row.hidden) visible++;
    });
    el.querySelector("[data-directory-empty]").hidden = visible > 0;
  });
}
function eventProgrammeHtml(e){
  const items = guestTimelineForEvent(e.id);
  const tracks = e.id === VIDHI_EVENT_ID ? vidhiComputeTracks(items) : null;
  if(tracks){
    const s = vidhiScheduleSections(tracks);
    const list = arr => `<ol class="moments">${arr.map(it=>momentRowHtml(it, {stripSide:true})).join("")}</ol>`;
    return `${s.shared.length ? `<h3 class="sub-label">Starting together</h3>${list(s.shared)}` : ""}
      <h3 class="sub-label">Two homes, two rituals, at the same time</h3>
      <div class="detail-tracks"><div><h4 class="track-label">${esc(sideLabel("partnerOne"))}</h4>${s.partnerOne.length ? list(s.partnerOne) : '<p class="prog-empty">Nothing scheduled yet.</p>'}</div><div><h4 class="track-label">${esc(sideLabel("partnerTwo"))}</h4>${s.partnerTwo.length ? list(s.partnerTwo) : '<p class="prog-empty">Nothing scheduled yet.</p>'}</div></div>
      <p class="tracks-bridge"><span class="merge-knot" aria-hidden="true"></span><span class="moment-time">${esc(fmtTime(s.merge.time))}</span> ${esc(displayTitle(s.merge))} — both sides come together</p>
      ${s.together.length ? `<h3 class="sub-label">Together</h3>${list(s.together)}` : ""}`;
  }
  return items.length ? `<ol class="moments">${items.map(it=>momentRowHtml(it)).join("")}</ol>` : `<p class="prog-empty">Schedule details coming soon.</p>`;
}
function renderGuestScheduleForEvent(el, e){
  const venue = venueOf(e.venueId);
  const events = guestEvents();
  const idx = events.findIndex(x=>x.id === e.id);
  const prev = events[idx-1], next = events[idx+1];
  const st = eventStatus(e);
  el.innerHTML = `
    ${guestPreviewLabelHtml()}
    <nav class="detail-nav" aria-label="Event navigation">
      <a class="back-link" href="#/schedule" data-route-back="sched-${e.id}">${UI_ICONS.back} All events</a>
      <span class="detail-count">${idx+1} of ${events.length}</span>
    </nav>
    <header class="detail-head folio" data-accent="${eventAccentKey(e)}">
      <div class="folio-art" aria-hidden="true">${motifSvg(artKey(e))}</div>
      <p class="page-kicker">${st === "live" ? '<span class="live-dot" aria-hidden="true"></span>Happening now · ' : st === "past" ? "Ended · " : ""}${esc(guestEventMood(e))}</p>
      <h1 class="page-title">${esc(e.title)}</h1>
      <p class="answer-mood">${esc(guestEventLine(e))}</p>
      <dl class="facts">
        ${factRow("When", `<span class="fact-main">${esc(fmtDate(e.startTime,{weekday:'long',month:'long',day:'numeric'}))}</span><span class="fact-sub">${eventRangeLabel(e)}</span>`)}
        ${factRow("Where", whereHtml(venue))}
        ${shuttleFactHtml(e)}
      </dl>
    </header>
    ${e.id === "event_wedding" ? `<div id="guest-clock-brochure-event"><section class="tool-row is-guide" aria-label="Ceremony guide"><span class="tool-icon" aria-hidden="true">${UI_ICONS.guide}</span><div class="tool-copy"><span class="tool-kicker">Ceremony guide</span><h2 class="tool-title">Follow every ritual</h2><p>What each moment means, when it happens and what to look for. Prints nicely, too.</p></div><a class="tool-action" href="#/guide" data-route-guide data-return-key="detail-guide">Open the guide ${UI_ICONS.arrow}</a></section></div>` : ""}
    <div id="guest-clock-event-camera">${guestLivePhotoCtaHtml(e.id)}</div>
    <section class="detail-section" aria-labelledby="prog-title"><h2 class="section-title" id="prog-title">Schedule</h2>${eventProgrammeHtml(e)}</section>
    ${guestEventDirectoryHtml(e.id)}
    <nav class="hop" aria-label="Other events">
      ${prev ? `<a class="hop-link is-prev" href="${routeHash({view:'timeline', eventId:prev.id})}" data-route-event="${prev.id}" data-accent="${eventAccentKey(prev)}"><span class="hop-dir">${UI_ICONS.back} Previous</span><span class="hop-title">${esc(prev.title)}</span></a>` : "<span></span>"}
      ${next ? `<a class="hop-link is-next" href="${routeHash({view:'timeline', eventId:next.id})}" data-route-event="${next.id}" data-accent="${eventAccentKey(next)}"><span class="hop-dir">Next ${UI_ICONS.arrow}</span><span class="hop-title">${esc(next.title)}</span></a>` : "<span></span>"}
    </nav>
    ${hashtagHtml()}`;
  wireGuestDirectory(el);
  wireSeatFinders(el);
}
function renderSeatingView(el){
  const reception = ev("event_reception");
  const venue = reception ? venueOf(reception.venueId) : null;
  el.innerHTML = `
    ${guestPreviewLabelHtml()}
    <header class="page-head folio" data-accent="reception">
      <div class="folio-art" aria-hidden="true">${motifSvg("reception")}</div>
      <p class="page-kicker">Reception seating</p>
      <h1 class="page-title">Find your table</h1>
      <p class="answer-mood">${reception ? `${esc(fmtDate(reception.startTime,{weekday:'long',month:'long',day:'numeric'}))} · ${esc(venue ? venue.name : "")}. Seating opens at 7:00 PM.` : ""}</p>
    </header>
    ${seatFinderHtml({withList:true, label:"Your name"})}
    <section class="detail-section" aria-labelledby="hall-title"><h2 class="section-title" id="hall-title">The room</h2>${hallPlanSvg(null)}</section>`;
  wireSeatFinders(el);
}

/* ---------------------------- Seating route (printed QR) ---------------------------- */
function isSeatingRoute(){ return /\/seating\/?$/.test(location.pathname); }
function renderSeatingPage(){
  document.title = "Find Your Table · Anika & Jay Demo";
  document.getElementById("app").innerHTML = `<div class="guest-app guest-theme-reception seating-page" data-sky="night">
    <main class="seating-shell" id="guest-main">
      <p class="monogram is-static" aria-hidden="true">${coupleMonogram()}</p>
      <p class="page-kicker">Reception seating</p>
      <h1 class="page-title">Find your table</h1>
      <p class="seating-intro">Search your name below and we’ll point you to your place for the celebration.</p>
      ${seatFinderHtml({withList:true, label:"Guest name"})}
      <a class="back-link" href="${isSeatingRoute() ? "/" : "#/"}">${UI_ICONS.back} Return to the wedding website</a>
    </main></div>`;
  wireSeatFinders(document);
  document.querySelector(".seat-input")?.focus({preventScroll:true});
}

/* ---------------------------- Clock ---------------------------- */
function updateGuestClockHtml(id, html){
  const target = document.getElementById(id);
  if(!target || target.innerHTML === html) return false;
  if(target.contains(document.activeElement) && target.querySelector("input:focus")) return false;
  target.innerHTML = html;
  return true;
}
function refreshGuestClock(){
  if(document.hidden || parseRoute().view === "seating-page" || !document.querySelector(".guest-app")) return;
  applyGuestTheme();
  applySky();
  if(state.guestView === "home"){
    const hero = document.getElementById("guest-clock-hero");
    const prevKey = hero?.querySelector("[data-answer-key]")?.getAttribute("data-answer-key");
    const finderValue = hero?.querySelector(".seat-input")?.value || "";
    const html = answerHtml();
    const tmp = document.createElement("div"); tmp.innerHTML = html;
    const newKey = tmp.firstElementChild?.getAttribute("data-answer-key");
    if(hero && !(hero.querySelector(".seat-input") === document.activeElement)){
      if(hero.innerHTML !== html){
        const sameMoment = prevKey && newKey && prevKey === newKey;
        if(sameMoment){
          /* Same moment: only the small living parts change (sun, countdowns,
             beads), so swap those in place and keep the motif still. */
          ["answer-top",".countdown",".g3-meta",".g3-progress",".answer-tracks",".g3-next",".g3-actions"].forEach(sel=>{
            const s = sel.startsWith(".") ? sel : "."+sel;
            const a = hero.querySelector(s), b = tmp.querySelector(s);
            if(a && b && a.outerHTML !== b.outerHTML) a.replaceWith(b);
          });
        } else {
          hero.innerHTML = html;
          if(finderValue){ const inp = hero.querySelector(".seat-input"); if(inp){ inp.value = finderValue; inp.dispatchEvent(new Event("input")); } }
          wireSeatFinders(hero);
          if(prevKey && newKey){
            hero.firstElementChild.classList.add("is-arriving");
            const status = document.getElementById("guest-live-status");
            if(status) status.textContent = `${hero.querySelector(".answer-kicker")?.textContent || ""}: ${hero.querySelector(".answer-title")?.textContent || ""}`;
          }
        }
      }
    }
    updateGuestClockHtml("g3-near", g3NearHtml());
  }
  if(state.guestView === "timeline" && state.guestScheduleEventId){
    updateGuestClockHtml("guest-clock-event-camera", guestLivePhotoCtaHtml(state.guestScheduleEventId));
  }
  if(state.guestView === "guide"){
    const list = document.getElementById("guide-rites");
    const html = guideRitualsHtml();
    if(list && list.innerHTML !== html){ list.innerHTML = html; list.querySelector(".rite.is-current")?.classList.add("is-arriving"); }
  }
  document.querySelectorAll("[data-clock-moment]").forEach(row=>{
    const item = data.timelineItems.find(t=>t.id===row.getAttribute("data-clock-moment"));
    if(!item) return;
    const cur = isGuestMomentCurrent(item);
    const past = !cur && now().getTime() >= spanEndOf(item);
    if(cur && !row.classList.contains("is-current")) row.classList.add("is-arriving");
    row.classList.toggle("is-current", cur);
    row.classList.toggle("is-past", past);
    const body = row.querySelector(".moment-body");
    const tag = row.querySelector(".moment-state");
    if(cur && !tag) body?.querySelector(".moment-title")?.insertAdjacentHTML("afterend", '<span class="moment-state">Now</span>');
    if(!cur && tag) tag.remove();
  });
  document.querySelectorAll("[data-route-event].is-live,[data-route-event].is-upcoming,[data-route-event].is-past").forEach(link=>{
    const e = ev(link.getAttribute("data-route-event"));
    if(!e) return;
    const st = eventStatus(e);
    ["is-live","is-upcoming","is-past"].forEach(c=>link.classList.toggle(c, c === "is-"+st));
  });
}
function renderShell(){ renderGuestShell(); }
function renderActiveView(){ renderGuestActiveView(); }

function boot(){
  loadPersisted();
  wireGlobalNavigation();
  wireG3Interactions();
  watchKeyboard();
  const origPush = history.pushState.bind(history);
  history.pushState = function(){ navStackDepth++; return origPush.apply(history, arguments); };
  window.addEventListener("popstate", ()=>{ navStackDepth = Math.max(0, navStackDepth-1); });
  if(isSeatingRoute()){ renderSeatingPage(); return; }
  applyRoute(false);
  setInterval(refreshGuestClock, 30000);
  document.addEventListener("visibilitychange", refreshGuestClock);
}
document.addEventListener("DOMContentLoaded", boot);
})();

