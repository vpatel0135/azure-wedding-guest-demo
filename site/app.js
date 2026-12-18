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
    "Hansa Shah",
    "Mahesh Shah",
    "Pushpa Mehra",
    "Naresh Mehra",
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
    "Camila Ortega",
    "Mateo Ortega"
   ]
  },
  {
   "number": 4,
   "guests": [
    "Zara Hussain",
    "Imran Hussain",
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
   WEDDING MOMENT · shared by Guest and Ops (2026-12-17)
   Keep this file byte-for-byte identical in
     azure-wedding-guest-demo/src/event-moment.js
     wedding-ops-dashboard-demo/src/event-moment.js
   so both apps always dress for the same celebration at the same minute.

   Input: the guest-facing window of each celebration ({key, start, end};
   key is the event id without "event_") and the time to judge.
   Output: {theme, mode, key}
     before   until midnight before the first celebration  theme "invite"
     live     inside a celebration's window                 theme = that event
     between  a daytime gap: already dressed for what's next theme = next event
     night    10 PM to 6 AM with nothing on                  theme = next event
     after    once the last celebration has ended            theme "keepsake"
   ========================================================================== */
const WEDDING_NIGHT_FROM = 22, WEDDING_NIGHT_UNTIL = 6;
function weddingMoment(windows, at){
  const t = at.getTime();
  const list = (windows || []).map(w=>({key:w.key, start:new Date(w.start).getTime(), end:new Date(w.end).getTime()}))
    .filter(w=>!Number.isNaN(w.start) && !Number.isNaN(w.end)).sort((a,b)=>a.start-b.start);
  if(!list.length) return {theme:"invite", mode:"before", key:null};
  const firstDay = new Date(list[0].start); firstDay.setHours(0,0,0,0);
  if(t < firstDay.getTime()) return {theme:"invite", mode:"before", key:null};
  if(t >= list[list.length-1].end) return {theme:"keepsake", mode:"after", key:null};
  const live = list.find(w=>t >= w.start && t < w.end);
  if(live) return {theme:live.key, mode:"live", key:live.key};
  const next = list.find(w=>w.start > t);
  const h = at.getHours();
  return {theme:next.key, mode:(h >= WEDDING_NIGHT_FROM || h < WEDDING_NIGHT_UNTIL) ? "night" : "between", key:next.key};
}
/* Evening celebrations wear depth; daytime ones wear warmth. */
const WEDDING_EVENING_THEMES = ["mehndi", "sangeet", "reception"];
function weddingTone(m){
  if(m.mode === "night") return "dark";
  if(m.mode === "live" && WEDDING_EVENING_THEMES.includes(m.theme)) return "dark";
  return "light";
}
/* Put the moment on <html> so the page, sheets and overlays all inherit it. */
function applyWeddingMoment(m){
  const root = document.documentElement;
  const tone = weddingTone(m);
  if(root.dataset.theme !== m.theme) root.dataset.theme = m.theme;
  if(root.dataset.mode !== m.mode) root.dataset.mode = m.mode;
  if(root.dataset.tone !== tone) root.dataset.tone = tone;
  const meta = document.querySelector('meta[name="theme-color"]');
  /* Each app's stylesheet names the browser-chrome color for the moment. */
  if(meta){ const c = getComputedStyle(root).getPropertyValue("--chrome").trim(); if(c) meta.setAttribute("content", c); }
}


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
   GUEST UI — V4 "One thing at a time" (2026-12-17)
   --------------------------------------------------------------------------
   Everything above this banner is the guest read layer (time normalization,
   phase/live detection, Vidhi track computation, seating matching, the
   transport gate). Everything below is presentation, rewritten for V4.

   V3 answered every question on the first screen at once. V4 answers one:
   what is happening, and what to do about it. The rest has a home of its
   own, one tap away:

     Today     the moment, its time and place, one action, what comes next
     Schedule  the four days, each event, each moment of each event
     Table     find your seat at the reception
     More      venues and travel, the ceremony guide, photo groups,
               sharing photos, saving the site, and this demo's clock

   The page still follows the day (each celebration has its own color and
   line drawing; the paper warms at golden hour and dims after sunset), but
   quietly. One serif title, one button, no boxes around things that do not
   need them. Motion only explains change: a new moment arrives, a sheet
   rises from where it was opened, a found table lights up. Everything holds
   still under prefers-reduced-motion.

   Routes are hash-based and survive refresh: #/, #/schedule,
   #/schedule/<event>, #/day/<date> (older links), #/seating, #/guide,
   #/more, #/places, #/groups. The /seating path stays the printed-QR entry.
   ========================================================================== */

const UI = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2"/><path d="M7 14h10v6H7z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  /* Tab icons: drawn for this site, thin and round, so they read as one family. */
  today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6"/></svg>',
  schedule: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 9.5h16M8.5 3v4M15.5 3v4M8 13.5h3M8 16.5h6"/></svg>',
  table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="4" r="1.3"/><circle cx="12" cy="20" r="1.3"/><circle cx="4" cy="12" r="1.3"/><circle cx="20" cy="12" r="1.3"/><circle cx="6.4" cy="6.4" r="1.1"/><circle cx="17.6" cy="17.6" r="1.1"/><circle cx="6.4" cy="17.6" r="1.1"/><circle cx="17.6" cy="6.4" r="1.1"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 7.5h14M5 12h14M5 16.5h9"/></svg>'
};

/* ---------------------------- Event line art ---------------------------- */
/* Generated, not shipped as images: each drawing inherits the event color,
   stays crisp at any size and can draw itself in (pathLength="1"). */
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
  return `<svg class="motif ${cls||''}" viewBox="0 0 240 240" aria-hidden="true" focusable="false">${make()}</svg>`;
}
const EVENT_VOICE = {
  mehndi: "Henna, chai and the first hellos between two families.",
  vidhi: "Two homes, two morning rituals, one lunch together.",
  sangeet: "Performances, aarti, and a garba circle that keeps growing.",
  wedding: "Under the mandap, around the fire, seven promises.",
  reception: "Golden hour drinks, a first dance, and a dance floor that stays open late.",
  farewell: "One more breakfast before everyone heads home."
};
function eventLine(e){ return EVENT_VOICE[artKey(e)] || ""; }

/* ---------------------------- The sky ---------------------------- */
/* Mid-June in the fictional Sample City: sunrise about 5:25 AM, sunset
   about 8:31 PM. The paper follows the sky only during the wedding week. */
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

/* ---------------------------- Small helpers ---------------------------- */
function coupleParts(){ return String(data.wedding.coupleNames||"").split(/\s*&\s*/).filter(Boolean).map(s=>s.trim()); }
function coupleTitleHtml(){
  const p = coupleParts();
  return p.length === 2 ? `${esc(p[0])} <span class="amp">&amp;</span> ${esc(p[1])}` : esc(data.wedding.coupleNames||"");
}
function sealHtml(){
  const p = coupleParts();
  return `<span class="seal" aria-hidden="true">${p.map(x=>esc(x[0])).join('<span class="seal-amp">&amp;</span>')}</span>`;
}
function eventAccent(e){ return e ? e.id.replace(/^event_/, "") : "countdown"; }
function dayLabelLong(dayId){ return fmtDate(dayId+"T12:00:00", {weekday:'long', month:'long', day:'numeric'}); }
function todayKey(){
  const t = now();
  const pad = n=>String(n).padStart(2,"0");
  return `${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(t.getDate())}`;
}
function defaultScheduleDay(){
  const days = guestDayGroups();
  if(!days.length) return null;
  if(getPhase() === "planning") return days[0].id;
  if(getPhase() === "post") return days[days.length-1].id;
  const key = todayKey();
  if(days.some(d=>d.id === key)) return key;
  return (days.find(d=>d.id > key) || days[days.length-1]).id;
}
function eventRangeLabel(e){ return `${fmtTime(e.startTime)} – ${fmtTime(e.endTime)}`; }
function eventStatus(e){
  const t = now().getTime();
  if(t >= new Date(e.endTime).getTime()) return "past";
  if(t >= new Date(e.startTime).getTime()) return "live";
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
function humanCountdown(iso){
  const m = minutesUntil(iso);
  if(m <= 0) return "";
  if(m < 60) return `in ${m} min`;
  const h = Math.floor(m/60), r = m % 60;
  if(h >= 24){ const d = Math.round(h/24); return `in ${d} day${d===1?"":"s"}`; }
  return r ? `in ${h} hr ${r} min` : `in ${h} hr`;
}
function momentRangeLabel(item){
  const end = Math.min(spanEndOf(item), new Date(ev(item.eventId)?.endTime || item.time).getTime());
  return end > new Date(item.time).getTime() ? `${fmtTime(item.time)} – ${fmtTime(new Date(end))}` : fmtTime(item.time);
}
function reducedMotion(){ return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
function liveStatus(msg){ const s = document.getElementById("g4-live"); if(s){ s.textContent = ""; setTimeout(()=>{ s.textContent = msg; }, 40); } }

/* A handful of petals, once, for a completed moment (finding your table,
   copying the hashtag, spotting every ritual). Positions go through the
   CSSOM so the strict style-src policy still holds. */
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
    const d = 40 + Math.random()*44;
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

/* ---------------------------- Routing ---------------------------- */
const ROUTE_VIEWS = ["home","schedule","event","seating","guide","more","places","groups"];
function parseRoute(){
  if(isSeatingRoute()) return {view:"seating-page"};
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  if(parts[0] === "schedule"){
    if(parts[1] && ev(parts[1])) return {view:"event", eventId:parts[1]};
    return {view:"schedule", day:null};
  }
  if(parts[0] === "day" && parts[1] && guestDayGroups().some(d=>d.id === parts[1])) return {view:"schedule", day:parts[1]};
  if(parts[0] === "day") return {view:"schedule", day:null};
  if(["seating","guide","more","places","groups"].includes(parts[0])) return {view:parts[0]};
  return {view:"home"};
}
function routeHash(r){
  if(r.view === "event") return `#/schedule/${encodeURIComponent(r.eventId)}`;
  if(r.view === "schedule") return r.day ? `#/day/${encodeURIComponent(r.day)}` : "#/schedule";
  if(r.view === "home") return "#/";
  return `#/${r.view}`;
}
/* Which tab a page belongs to: the tab bar always shows where you are. */
function tabOf(view){
  if(view === "event" || view === "schedule") return "schedule";
  if(view === "seating") return "seating";
  if(view === "home") return "home";
  return "more";
}
const placeMemory = new Map();
let navDepth = 0;
function rememberPlace(){
  const key = location.hash || "#/";
  const f = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute("data-key");
  placeMemory.set(key, {y: window.scrollY, focusKey: f || null});
}
function navigate(route, opts){
  const o = opts || {};
  rememberPlace();
  const hash = routeHash(route);
  if((location.hash || "#/") === hash){ applyRoute(false); return; }
  if(o.replace) history.replaceState(null, "", hash);
  else { history.pushState(null, "", hash); navDepth++; }
  applyRoute(false);
}
function goBack(fallback){
  if(navDepth > 0){ history.back(); return; }
  navigate(fallback, {replace:true});
}
function applyRoute(isHistory){
  const r = parseRoute();
  if(r.view === "seating-page"){ renderSeatingPage(); return; }
  if(!document.getElementById("g4-view")) renderShell();
  const prev = state.guestView;
  state.guestView = r.view === "event" ? "timeline" : r.view;
  state.guestScheduleEventId = r.view === "event" ? r.eventId : null;
  state.route = r;
  if(r.view === "schedule" && r.day) state.scheduleDay = r.day;
  updateChrome();
  renderView(true);
  const mem = placeMemory.get(location.hash || "#/");
  if(isHistory && mem){
    window.scrollTo(0, mem.y || 0);
    if(mem.focusKey){ const t = document.querySelector(`[data-key="${CSS.escape(mem.focusKey)}"]`); if(t){ t.focus({preventScroll:true}); t.classList.add("is-returned"); setTimeout(()=>t.classList.remove("is-returned"), 1300); } }
  } else {
    window.scrollTo(0, 0);
    if(prev && prev !== state.guestView) document.querySelector("#g4-view h1")?.focus({preventScroll:true});
  }
}

/* ---------------------------- Shell ---------------------------- */
const TABS = [
  {id:"home", href:"#/", label:"Today", icon:"today"},
  {id:"schedule", href:"#/schedule", label:"Schedule", icon:"schedule"},
  {id:"seating", href:"#/seating", label:"Table", icon:"table"},
  {id:"more", href:"#/more", label:"More", icon:"more"}
];
function tabLabel(t){ return t.id === "home" && getPhase() !== "week" ? "Home" : t.label; }
function demoTimeText(){
  return state.simDate ? `${fmtDate(now(),{weekday:'short'})} ${fmtTime(now())}` : "Real time";
}
function demoButtonHtml(where){
  if(!isPreviewMode()) return "";
  return `<button type="button" class="g4-demo g4-demo-${where}" data-demo-open data-key="demo-${where}" aria-haspopup="dialog">
      <span class="g4-demo-dot" aria-hidden="true"></span><span class="g4-demo-time">${esc(demoTimeText())}</span><span class="visually-hidden">. Demo clock and about this demo</span>
    </button>`;
}
function renderShell(){
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="g4" data-sky="${skyPhase()}">
      <a class="skip-link" href="#g4-main">Skip to content</a>
      <div class="g4-wash" aria-hidden="true"></div>
      <header class="g4-top">
        <a class="g4-brand" href="#/" data-nav-home>${sealHtml()}<span class="g4-brand-name">${coupleTitleHtml()}</span><span class="visually-hidden">, home</span></a>
        <nav class="g4-side" aria-label="Wedding website">
          ${TABS.map(t=>`<a class="g4-side-link" href="${t.href}" data-tab="${t.id}">${UI[t.icon]}<span>${esc(tabLabel(t))}</span></a>`).join("")}
          <div class="g4-side-sub">
            <a href="#/places" data-sub="places">Venues &amp; travel</a>
            <a href="#/guide" data-sub="guide">Ceremony guide</a>
            <a href="#/groups" data-sub="groups">Photo groups</a>
          </div>
        </nav>
        ${demoButtonHtml("top")}
      </header>
      <main id="g4-main" tabindex="-1"><div id="g4-view" class="g4-view"></div></main>
      <nav class="g4-tabs" aria-label="Sections">
        ${TABS.map(t=>`<a class="g4-tab" href="${t.href}" data-tab="${t.id}">${UI[t.icon]}<span>${esc(tabLabel(t))}</span></a>`).join("")}
      </nav>
      <div class="visually-hidden" aria-live="polite" id="g4-live"></div>
      <dialog class="g4-sheet" id="g4-sheet" aria-labelledby="g4-sheet-title"><div class="g4-sheet-inner">
        <div class="g4-sheet-grip" aria-hidden="true"></div>
        <header class="g4-sheet-head"><div><p class="g4-sheet-kicker" id="g4-sheet-kicker"></p><h2 class="g4-sheet-title" id="g4-sheet-title"></h2></div>
          <button type="button" class="g4-sheet-close" data-sheet-close aria-label="Close">${UI.close}</button></header>
        <div class="g4-sheet-body" id="g4-sheet-body"></div>
      </div></dialog>
    </div>`;
  wireSheet();
}
/* The theme follows the clock, never the page: Guest and Ops share the same
   rule (event-moment.js), so both apps dress for the same celebration. */
function guestMoment(){
  return weddingMoment(guestEvents().map(e=>({key:eventAccent(e), start:e.startTime, end:e.endTime})), now());
}
function themeKey(){ return guestMoment().theme; }
function updateChrome(){
  applyWeddingMoment(guestMoment());
  const root = document.querySelector(".g4");
  if(!root) return;
  root.setAttribute("data-sky", skyPhase());
  root.setAttribute("data-view", (state.route||{}).view || "home");
  const tab = tabOf((state.route||{}).view || "home");
  document.querySelectorAll("[data-tab]").forEach(a=>{
    const on = a.getAttribute("data-tab") === tab;
    a.classList.toggle("is-on", on);
    if(on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  document.querySelectorAll("[data-sub]").forEach(a=>{
    const on = a.getAttribute("data-sub") === (state.route||{}).view;
    a.classList.toggle("is-on", on);
    if(on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  document.querySelectorAll(".g4-demo-time").forEach(s=>{ s.textContent = demoTimeText(); });
}

/* ---------------------------- Views ---------------------------- */
const TITLES = {home:"", schedule:"Schedule", event:"", seating:"Find your table", guide:"Ceremony guide", more:"More", places:"Venues & travel", groups:"Photo groups"};
function renderView(entering){
  const el = document.getElementById("g4-view");
  const r = state.route || {view:"home"};
  const fns = {home:renderHome, schedule:renderSchedule, event:renderEvent, seating:renderSeating, guide:renderGuide, more:renderMore, places:renderPlaces, groups:renderGroups};
  (fns[r.view] || renderHome)(el);
  const couple = data.wedding.coupleNames;
  const pageTitle = r.view === "event" ? (ev(r.eventId)||{}).title : TITLES[r.view];
  document.title = `${pageTitle ? pageTitle + " · " : ""}Wedding Guest View Demo · ${couple}`;
  if(entering && !reducedMotion()){
    el.classList.remove("is-entering"); void el.offsetWidth; el.classList.add("is-entering");
  }
}

/* ---------------------------- Today (home) ---------------------------- */
/* One model, five states: countdown, upcoming, live, between days, after. */
const RECEPTION_SEATED_BY = "19:35"; // after the grand entrances, "Find my table" gives way
function homeModel(){
  const phase = getPhase();
  const events = guestEvents();
  if(phase === "planning"){
    const b = weddingWeekBounds();
    const first = events[0];
    const days = daysUntil(b.start);
    return {state:"countdown", accent:"countdown",
      eyebrow:`${fmtDate(b.start+"T00:00:00",{month:'long',day:'numeric'})}–${fmtDate(b.end+"T00:00:00",{day:'numeric'})}, ${fmtDate(b.end+"T00:00:00",{year:'numeric'})} · ${esc(data.wedding.city||"")}`,
      titleHtml: coupleTitleHtml(), title: data.wedding.coupleNames,
      big: {num: days, unit: `day${days===1?"":"s"} to go`},
      line: first ? `The weekend begins with <b>${esc(first.title)}</b>, ${esc(fmtDate(first.startTime,{weekday:'long', month:'long', day:'numeric'}))}.` : "",
      primary:{label:"See the schedule", href:"#/schedule", route:{view:"schedule"}},
      secondary:{label:"Venues, parking and shuttles", href:"#/places", route:{view:"places"}},
      next: first ? {label:"First up", title:first.title, when:`${fmtDate(first.startTime,{weekday:'short',month:'short',day:'numeric'})}, ${fmtTime(first.startTime)}`, event:first.id} : null};
  }
  if(phase === "post") return postModel("Four days, six celebrations, and you were part of every one.");
  const cur = guestCurrentItem();
  const live = guestLiveEvent();
  const e = cur ? ev(cur.eventId) : live;
  if(e){
    const venue = venueOf(e.venueId);
    const m = {state:"live", accent:eventAccent(e), eventId:e.id, venue,
      eyebrow:`Now at the ${esc(e.title)}`, title: cur ? displayTitle(cur) : e.title, curId: cur ? cur.id : null,
      when: cur ? `Until ${fmtTime(new Date(Math.min(spanEndOf(cur), new Date(e.endTime).getTime())))}` : `Until ${fmtTime(e.endTime)}`};
    m.titleHtml = esc(m.title);
    if(e.id === VIDHI_EVENT_ID){
      const tracks = vidhiComputeTracks(guestTimelineForEvent(e.id));
      if(tracks && tracks.isDual){ m.tracks = tracks; m.title = e.title; m.titleHtml = esc(e.title); m.curId = null; m.eyebrow = "Now, in both homes at once"; m.when = `Until ${fmtTime(e.endTime)}`; }
    }
    m.primary = primaryFor(m, e, venue);
    m.next = m.tracks ? null : nextFor(e);
    return m;
  }
  const upcoming = events.find(x=>new Date(x.startTime).getTime() > now().getTime());
  if(upcoming){
    const venue = venueOf(upcoming.venueId);
    const sameDay = isSameDay(new Date(upcoming.startTime), now());
    const m = {state:"upcoming", accent:eventAccent(upcoming), eventId:upcoming.id, venue,
      eyebrow: sameDay ? `Next, today at ${fmtTime(upcoming.startTime)}` : `Next, ${esc(relativeDayPhrase(upcoming.startTime).replace(/^Tomorrow$/,"tomorrow"))} at ${fmtTime(upcoming.startTime)}`,
      title: upcoming.title, titleHtml: esc(upcoming.title),
      when: sameDay ? humanCountdown(upcoming.startTime).replace(/^in /, "Starts in ") : eventRangeLabel(upcoming)};
    const soon = sameDay && minutesUntil(upcoming.startTime) <= 180;
    m.primary = soon && venue ? {label:"Getting there", venue:venue.id} : {label:"See the program", href:routeHash({view:"event", eventId:upcoming.id}), route:{view:"event", eventId:upcoming.id}};
    const after = events.find(x=>new Date(x.startTime).getTime() > new Date(upcoming.startTime).getTime());
    m.next = after ? {label:"After that", title:after.title, when:`${relativeDayPhrase(after.startTime)}, ${fmtTime(after.startTime)}`, event:after.id} : null;
    return m;
  }
  return postModel("That was the last celebration. Thank you for being part of it.");
}
function postModel(lede){
  const g = memoriesHref();
  return {state:"post", accent:"farewell", eyebrow:"With love, " + esc(data.wedding.coupleNames), title:"Thank you", titleHtml:"Thank you", line: esc(lede),
    primary: g ? {label:"Explore the memories", href:g, external:false} : (data.wedding.hashtag ? {label:`Copy ${data.wedding.hashtag}`, copy:true} : null),
    secondary: g && data.wedding.hashtag ? {label:`Copy ${data.wedding.hashtag}`, copy:true} : null,
    next:null};
}
function memoriesHref(){
  /* The Gallery is a sibling demo on the portfolio only. Standalone, there is
     nowhere to send guests, so the hashtag stands in. */
  return /\/demos\/wedding-guest(?:\.html)?\/?$/.test(location.pathname) ? "/demos/wedding-gallery" : null;
}
function primaryFor(m, e, venue){
  const t = now().getTime();
  const started = (t - new Date(e.startTime).getTime()) / 60000;
  if(e.id === "event_reception" && (data.seatingTables||[]).length && t < new Date(`${e.startTime.slice(0,10)}T${RECEPTION_SEATED_BY}:00`).getTime())
    return {label:"Find my table", href:"#/seating", route:{view:"seating"}, focusSeat:true};
  if(started < 20 && venue) return {label:"Getting there", venue:venue.id};
  if(e.id === "event_wedding" && guideCurrentIndex() >= 0) return {label:"Follow the ceremony", href:"#/guide", route:{view:"guide"}};
  return {label:"See the program", href:routeHash({view:"event", eventId:e.id}), route:{view:"event", eventId:e.id}};
}
function nextFor(e){
  const next = guestUpcomingItem();
  if(next && next.eventId === e.id) return {label:"Next", title:displayTitle(next), when:`${fmtTime(next.time)} · ${humanCountdown(next.time)}`, moment:next.id};
  const nextEvent = guestEvents().find(x=>new Date(x.startTime).getTime() > now().getTime());
  if(nextEvent){
    const sameDay = isSameDay(new Date(nextEvent.startTime), now());
    return {label:"Next", title:nextEvent.title, when: sameDay ? fmtTime(nextEvent.startTime) : `${relativeDayPhrase(nextEvent.startTime)}, ${fmtTime(nextEvent.startTime)}`, event:nextEvent.id};
  }
  return {label:"Next", title:"That’s the last moment of the weekend", when:"", none:true};
}
function actionHtml(a, cls, key){
  if(!a) return "";
  const k = `data-key="${key}"`;
  if(a.copy) return `<button type="button" class="${cls}" data-copy-hashtag ${k}><span class="lbl">${UI.copy}<span>${esc(a.label)}</span></span><span class="done" aria-hidden="true">${UI.check} Copied</span></button>`;
  if(a.venue) return `<button type="button" class="${cls}" data-venue="${esc(a.venue)}" ${k} aria-haspopup="dialog"><span class="lbl"><span>${esc(a.label)}</span>${UI.arrow}</span></button>`;
  return `<a class="${cls}" href="${esc(a.href)}" ${a.route ? `data-route='${esc(JSON.stringify(a.route))}'` : ""} ${a.focusSeat ? "data-focus-seat" : ""} ${k}><span class="lbl"><span>${esc(a.label)}</span>${UI.arrow}</span></a>`;
}
function tracksHtml(tracks){
  const side = (key, s)=>`<div class="g4-side-track">
      <dt>${esc(sideLabel(key))}</dt>
      <dd>${s.current ? `<button type="button" class="g4-link" data-moment="${esc(s.current.id)}" aria-haspopup="dialog">${esc(vidhiStripSidePrefix(displayTitle(s.current)))}</button>` : `<span class="g4-quiet">Not started yet</span>`}
      ${s.next ? `<span class="g4-track-next">Then ${esc(vidhiStripSidePrefix(displayTitle(s.next)))}, ${fmtTime(s.next.time)}</span>` : ""}</dd>
    </div>`;
  return `<dl class="g4-tracks">${side("partnerOne", tracks.partnerOne)}${side("partnerTwo", tracks.partnerTwo)}</dl>
    <p class="g4-merge">Together again for ${esc(vidhiStripSidePrefix(displayTitle(tracks.merge)).toLowerCase())} at ${fmtTime(tracks.merge.time)}</p>`;
}
function nextRowHtml(n){
  if(!n) return "";
  if(n.none) return `<p class="g4-next is-static"><span class="g4-next-label">${esc(n.label)}</span><span class="g4-next-title">${esc(n.title)}</span></p>`;
  const attr = n.moment ? `data-moment="${esc(n.moment)}"` : `data-event-sheet="${esc(n.event)}"`;
  return `<button type="button" class="g4-next" ${attr} data-key="home-next" aria-haspopup="dialog">
      <span class="g4-next-label">${esc(n.label)}</span>
      <span class="g4-next-main"><span class="g4-next-title">${esc(n.title)}</span>${n.when ? `<span class="g4-next-when">${esc(n.when)}</span>` : ""}</span>
      ${UI.chev}
    </button>`;
}
function homeKey(m){ return `${m.state}|${m.title}|${m.eventId||""}`; }
function homeHtml(){
  const m = homeModel();
  const titleIsButton = m.state === "live" && m.curId;
  const title = titleIsButton
    ? `<button type="button" class="g4-title-btn" data-moment="${esc(m.curId)}" data-key="home-title" aria-haspopup="dialog">${m.titleHtml}</button>`
    : m.titleHtml;
  const venueBtn = m.venue ? `<button type="button" class="g4-place" data-venue="${esc(m.venue.id)}" data-key="home-venue" aria-haspopup="dialog">${UI.pin}<span>${esc(m.venue.name)}</span><span class="visually-hidden">: address and parking</span></button>` : "";
  return `<section class="g4-home is-${m.state}" data-accent="${m.accent}" data-home-key="${esc(homeKey(m))}" aria-labelledby="g4-home-title">
      <div class="g4-art" aria-hidden="true">${motifSvg(m.accent)}</div>
      <p class="g4-eyebrow">${m.state === "live" ? '<span class="g4-pulse" aria-hidden="true"></span>' : ""}${m.eyebrow}</p>
      <h1 class="g4-title" id="g4-home-title" tabindex="-1">${title}</h1>
      ${m.big ? `<p class="g4-count"><span class="g4-count-num">${m.big.num}</span> <span class="g4-count-unit">${esc(m.big.unit)}</span></p>` : ""}
      ${m.when || venueBtn ? `<p class="g4-when">${m.when ? `<span>${esc(m.when)}</span>` : ""}${venueBtn}</p>` : ""}
      ${m.line ? `<p class="g4-line">${m.line}</p>` : ""}
      ${m.tracks ? tracksHtml(m.tracks) : ""}
      <div class="g4-act">${actionHtml(m.primary, "g4-primary", "home-primary")}${m.secondary ? actionHtml(m.secondary, "g4-secondary", "home-secondary") : ""}</div>
      ${m.next ? nextRowHtml(m.next) : '<span class="g4-foot-space" aria-hidden="true"></span>'}
    </section>`;
}
/* Wide screens have room for the rest of today, quietly, beside the answer. */
function todayAsideHtml(){
  const tk = todayKey();
  const items = guestTimeline().filter(it=>dayKeyOf(it) === tk);
  if(!items.length || getPhase() !== "week") return "";
  const t = now().getTime();
  return `<aside class="g4-aside" aria-labelledby="g4-aside-title">
      <h2 class="g4-aside-title" id="g4-aside-title">Today’s program</h2>
      <ol class="g4-moments is-compact">${items.map(it=>momentRowHtml(it, {compact:true})).join("")}</ol>
      <a class="g4-textlink" href="#/schedule" data-route='{"view":"schedule"}'>The whole weekend ${UI.arrow}</a>
    </aside>`;
}
function renderHome(el){
  el.innerHTML = `<div class="g4-home-wrap">${homeHtml()}${todayAsideHtml()}</div>`;
  drawArt(el);
}
function drawArt(scope){
  scope.querySelectorAll(".g4-art .motif").forEach(svg=>{ if(!reducedMotion()) svg.classList.add("is-drawing"); });
}

/* ---------------------------- Moments ---------------------------- */
function momentRowHtml(item, opts){
  const o = opts || {};
  const curr = isGuestMomentCurrent(item);
  const past = !curr && now().getTime() >= spanEndOf(item);
  const title = o.stripSide ? vidhiStripSidePrefix(displayTitle(item)) : displayTitle(item);
  const hasMore = !!(item.guestNote || (item.guestSubMoments && item.guestSubMoments.length));
  return `<li class="g4-moment ${curr?'is-now':''} ${past?'is-past':''}" data-clock-moment="${esc(item.id)}">
      <button type="button" class="g4-moment-btn" data-moment="${esc(item.id)}" data-key="m-${esc(item.id)}" aria-haspopup="dialog">
        <span class="g4-moment-time">${esc(displayTimeLabel(item))}</span>
        <span class="g4-moment-title">${esc(title)}${curr ? '<span class="g4-now">Now</span>' : past ? '<span class="visually-hidden"> (earlier)</span>' : ""}</span>
        ${hasMore && !o.compact ? `<span class="g4-moment-more" aria-hidden="true">${UI.chev}</span>` : ""}
      </button>
    </li>`;
}

/* ---------------------------- Schedule ---------------------------- */
function renderSchedule(el){
  const days = guestDayGroups();
  const sel = state.scheduleDay && days.some(d=>d.id === state.scheduleDay) ? state.scheduleDay : defaultScheduleDay();
  state.scheduleDay = sel;
  const tk = todayKey();
  const day = days.find(d=>d.id === sel);
  el.innerHTML = `
    <header class="g4-page-head">
      <h1 class="g4-page-title" tabindex="-1">Schedule</h1>
      <p class="g4-page-sub">${guestEvents().length} celebrations over ${days.length} days</p>
    </header>
    <div class="g4-days" role="tablist" aria-label="Choose a day">
      ${days.map(d=>`<button type="button" role="tab" class="g4-day ${d.id===sel?'is-on':''}" data-day="${d.id}" aria-selected="${d.id===sel}" aria-controls="g4-day-panel" tabindex="${d.id===sel?0:-1}" data-key="day-${d.id}">
        <span class="g4-day-dow">${esc(d.id===tk ? "Today" : fmtDate(d.id+"T12:00:00",{weekday:'short'}))}</span><span class="g4-day-num">${esc(fmtDate(d.id+"T12:00:00",{day:'numeric'}))}</span></button>`).join("")}
    </div>
    <div class="g4-day-panel" id="g4-day-panel" role="tabpanel" aria-label="${esc(day ? dayLabelLong(day.id) : "")}">
      <p class="g4-day-label">${esc(day ? dayLabelLong(day.id) : "")}</p>
      ${day ? `<ul class="g4-events">${day.events.map(eventRowHtml).join("")}</ul>` : `<p class="g4-empty">The schedule will be posted soon.</p>`}
    </div>`;
}
function eventRowHtml(e){
  const st = eventStatus(e);
  const venue = venueOf(e.venueId);
  return `<li><a class="g4-event-row is-${st}" href="${routeHash({view:'event', eventId:e.id})}" data-route='${esc(JSON.stringify({view:"event", eventId:e.id}))}' data-accent="${eventAccent(e)}" data-key="ev-${e.id}" data-status-event="${e.id}">
      <span class="g4-event-time">${fmtTime(e.startTime)}</span>
      <span class="g4-event-copy"><span class="g4-event-title">${esc(e.title)}</span><span class="g4-event-meta">${st === "live" ? '<span class="g4-now">Now</span>' : st === "past" ? "Ended · " : ""}${venue ? esc(venue.name) : "Venue to be announced"}</span></span>
      <span class="g4-event-art" aria-hidden="true">${motifSvg(eventAccent(e), "is-mini")}</span>
    </a></li>`;
}
function eventProgramHtml(e){
  const items = guestTimelineForEvent(e.id);
  const tracks = e.id === VIDHI_EVENT_ID ? vidhiComputeTracks(items) : null;
  const list = arr => `<ol class="g4-moments">${arr.map(it=>momentRowHtml(it, {stripSide: !!tracks})).join("")}</ol>`;
  if(tracks){
    const s = vidhiScheduleSections(tracks);
    return `${s.shared.length ? `<h3 class="g4-sub">Together first</h3>${list(s.shared)}` : ""}
      <div class="g4-split">
        <div><h3 class="g4-sub">${esc(sideLabel("partnerOne"))}</h3>${s.partnerOne.length ? list(s.partnerOne) : '<p class="g4-empty">Nothing scheduled yet.</p>'}</div>
        <div><h3 class="g4-sub">${esc(sideLabel("partnerTwo"))}</h3>${s.partnerTwo.length ? list(s.partnerTwo) : '<p class="g4-empty">Nothing scheduled yet.</p>'}</div>
      </div>
      <h3 class="g4-sub">Together again</h3>${list([s.merge, ...s.together])}`;
  }
  return items.length ? list(items) : `<p class="g4-empty">Details coming soon.</p>`;
}
function renderEvent(el){
  const e = ev(state.route.eventId);
  if(!e){ navigate({view:"schedule"}, {replace:true}); return; }
  const venue = venueOf(e.venueId);
  const events = guestEvents();
  const idx = events.findIndex(x=>x.id === e.id);
  const prev = events[idx-1], next = events[idx+1];
  const st = eventStatus(e);
  const shuttles = guestFacingTransportation(e.id);
  const links = [];
  if(e.id === "event_wedding"){
    links.push(`<a class="g4-row-link" href="#/guide" data-route='{"view":"guide"}' data-key="ev-guide"><span><b>Ceremony guide</b><small>What each ritual means, as it happens</small></span>${UI.chev}</a>`);
    links.push(`<a class="g4-row-link" href="#/groups" data-route='{"view":"groups"}' data-key="ev-groups"><span><b>Photo groups</b><small>Find your group for photos after lunch</small></span>${UI.chev}</a>`);
  }
  if(e.id === "event_reception" && (data.seatingTables||[]).length){
    links.push(`<a class="g4-row-link" href="#/seating" data-route='{"view":"seating"}' data-key="ev-seat"><span><b>Find your table</b><small>Search your name, see the room</small></span>${UI.chev}</a>`);
  }
  el.innerHTML = `
    <a class="g4-back" href="#/schedule" data-back='{"view":"schedule"}' data-key="ev-back">${UI.back}<span>Schedule</span></a>
    <header class="g4-event-head" data-accent="${eventAccent(e)}">
      <div class="g4-art is-small" aria-hidden="true">${motifSvg(eventAccent(e))}</div>
      <p class="g4-eyebrow">${st === "live" ? '<span class="g4-pulse" aria-hidden="true"></span>Happening now · ' : st === "past" ? "Earlier · " : ""}${esc(fmtDate(e.startTime,{weekday:'long', month:'long', day:'numeric'}))}</p>
      <h1 class="g4-title is-page" tabindex="-1">${esc(e.title)}</h1>
      <p class="g4-when"><span>${eventRangeLabel(e)}</span>${venue ? `<button type="button" class="g4-place" data-venue="${esc(venue.id)}" data-key="ev-venue" aria-haspopup="dialog">${UI.pin}<span>${esc(venue.name)}</span><span class="visually-hidden">: address and parking</span></button>` : ""}</p>
      <p class="g4-line is-voice">${esc(eventLine(e))}</p>
    </header>
    ${links.length ? `<nav class="g4-row-links" aria-label="For this event">${links.join("")}</nav>` : ""}
    <section class="g4-section" aria-labelledby="g4-prog">
      <h2 class="g4-h2" id="g4-prog">The program</h2>
      ${eventProgramHtml(e)}
      ${shuttles.length ? `<p class="g4-note">${shuttles.map(s=>`Shuttle: ${esc(s.guestInstructions || `${fmtTime(s.departureTime)} from ${venueOf(s.pickupVenueId)?.name || "the lobby"}`)}`).join(" ")}</p>` : ""}
    </section>
    <div id="g4-camera">${livePhotoHtml(e.id)}</div>
    <nav class="g4-hop" aria-label="Other celebrations">
      ${prev ? `<a class="g4-hop-link is-prev" href="${routeHash({view:'event', eventId:prev.id})}" data-route='${esc(JSON.stringify({view:"event", eventId:prev.id}))}' data-replace><span class="g4-hop-dir">${UI.back} Before</span><span class="g4-hop-title">${esc(prev.title)}</span></a>` : "<span></span>"}
      ${next ? `<a class="g4-hop-link is-next" href="${routeHash({view:'event', eventId:next.id})}" data-route='${esc(JSON.stringify({view:"event", eventId:next.id}))}' data-replace><span class="g4-hop-dir">After ${UI.chev}</span><span class="g4-hop-title">${esc(next.title)}</span></a>` : "<span></span>"}
    </nav>`;
  drawArt(el);
}

/* Event camera: shown only for the one live event with a checked-in https
   link (none in this demo dataset, so nothing renders). Mehndi never has
   one: photo sharing starts at the family ceremony. */
function livePhotoHtml(eventId){
  const liveId = guestLiveEventId();
  if(!liveId || liveId !== eventId || eventId === MEHNDI_EVENT_ID) return "";
  const config = guestPhotoLinkForEvent(liveId);
  if(!config) return "";
  const e = ev(liveId);
  return `<section class="g4-section" aria-label="Event camera"><a class="g4-row-link" href="${esc(config.url)}" target="_blank" rel="noopener"><span><b>Take a photo with us</b><small>Opens the ${esc(e.title)} event camera in a new tab</small></span>${UI.arrow}</a></section>`;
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
function hallPlanSvg(yours){
  const tables = data.seatingTables || [];
  return `<svg class="hall" viewBox="0 0 800 580" role="img" aria-label="${yours ? `Room plan with table ${yours} highlighted and the walk from the entrance` : "Room plan of the reception hall"}">
      <rect class="hall-room" x="20" y="20" width="760" height="530" rx="28"/>
      <rect class="hall-stage" x="300" y="56" width="200" height="54" rx="10"/><text class="hall-label" x="400" y="90">Stage</text>
      <rect class="hall-floor" x="280" y="160" width="240" height="230" rx="18"/><text class="hall-label" x="400" y="281">Dance floor</text>
      ${yours ? `<path class="hall-walk" pathLength="1" d="${hallWalk(yours)}"/>` : ""}
      ${tables.map(t=>{ const c = HALL_TABLES[t.number]; if(!c) return ""; const mine = t.number === yours;
        return `<g class="hall-table ${mine?'is-yours':''}"><circle cx="${c[0]}" cy="${c[1]}" r="40"/><text x="${c[0]}" y="${c[1]+9}">${t.number}</text></g>`; }).join("")}
      <path class="hall-door" d="M360 550h80"/><text class="hall-label is-small" x="400" y="574">Entrance</text>
    </svg>`;
}
let seatSeq = 0;
function seatFinderHtml(opts){
  const o = opts || {};
  const id = `seat-${++seatSeq}`;
  const tables = data.seatingTables || [];
  return `<div class="g4-finder" data-seat-finder>
    <label class="g4-field-label" for="${id}">${esc(o.label || "Your name")}</label>
    <div class="g4-field">${UI.search}<input id="${id}" class="g4-input" type="search" inputmode="search" placeholder="Start typing your name" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="search" aria-describedby="${id}-hint"></div>
    <p class="g4-hint" id="${id}-hint">First or last name. A close spelling works too.</p>
    <div class="g4-seat-result" data-seat-result aria-live="polite"></div>
    <details class="g4-browse" data-seat-browse><summary>Browse all ${tables.length} tables</summary>
      <div class="g4-browse-list">${tables.map(t=>`<div class="g4-browse-table" data-seat-table="${t.number}"><h3>Table ${t.number}</h3><ul>${t.guests.map(n=>`<li>${esc(n)}</li>`).join("")}</ul></div>`).join("")}</div>
    </details>
  </div>`;
}
function tablemates(match){
  const table = (data.seatingTables||[]).find(t=>t.number === match.number);
  if(!table) return "";
  const others = table.guests.filter(n=>n !== match.name).map(n=>n.split(" ")[0]);
  if(!others.length) return "";
  const shown = others.slice(0,3), rest = others.length - shown.length;
  return `With ${shown.map(esc).join(", ")}${rest ? ` and ${rest} more` : ""}`;
}
function placeCardHtml(match){
  const where = match.number <= 3 ? "Left of the dance floor" : match.number <= 6 ? "Right of the dance floor" : "In front, near the entrance";
  return `<div class="g4-card" role="group" aria-label="${esc(match.name)}, table ${match.number}" tabindex="-1">
    <div class="g4-card-top">
      <span class="g4-card-name">${esc(match.name)}</span>
      <span class="g4-card-label">Table</span>
      <span class="g4-card-num">${match.number}</span>
      <span class="g4-card-where">${esc(where)}</span>
      <span class="g4-card-mates">${tablemates(match)}</span>
    </div>
    <div class="g4-card-plan">${hallPlanSvg(match.number)}</div>
  </div>`;
}
function wireSeatFinders(scope){
  scope.querySelectorAll("[data-seat-finder]").forEach(finder=>{
    const input = finder.querySelector(".g4-input");
    const out = finder.querySelector("[data-seat-result]");
    let lastKey = "";
    const show = (match, celebrate)=>{
      out.innerHTML = placeCardHtml(match);
      finder.querySelectorAll("[data-seat-table]").forEach(t=>t.classList.toggle("is-yours", +t.getAttribute("data-seat-table") === match.number));
      if(celebrate) setTimeout(()=>petalBurst(out.querySelector(".g4-card-num")), 380);
    };
    input.addEventListener("focus", ()=>{
      if(window.innerWidth < 720) setTimeout(()=>input.scrollIntoView({block:"start", behavior: reducedMotion() ? "auto" : "smooth"}), 260);
    });
    input.addEventListener("input", ()=>{
      const raw = input.value;
      if(raw.trim().length < 2){ out.innerHTML = ""; lastKey = ""; return; }
      const matches = seatingMatches(raw);
      const key = matches.map(m=>m.name+m.number).join("|") || "none";
      if(key === lastKey) return;
      lastKey = key;
      if(!matches.length){ out.innerHTML = `<p class="g4-none">We couldn’t find “${esc(raw.trim())}”. Try a shorter spelling, or browse the tables below.</p>`; return; }
      if(matches.length === 1){ show(matches[0], true); return; }
      out.innerHTML = `<p class="g4-choices-head">${matches.length} guests match. Tap your name.</p><ul class="g4-choices">${matches.slice(0,8).map((m,i)=>`<li><button type="button" class="g4-choice" data-seat-choice="${i}"><span>${esc(m.name)}</span><span class="g4-choice-table">Table ${m.number}</span></button></li>`).join("")}</ul>`;
      out.querySelectorAll("[data-seat-choice]").forEach(b=>b.addEventListener("click", ()=>{
        show(matches[+b.getAttribute("data-seat-choice")], true);
        out.querySelector(".g4-card")?.focus();
      }));
    });
    input.addEventListener("keydown", e=>{ if(e.key === "Enter") input.blur(); });
  });
}
function renderSeating(el){
  const reception = ev("event_reception");
  const venue = reception ? venueOf(reception.venueId) : null;
  el.innerHTML = `
    <header class="g4-page-head">
      <h1 class="g4-page-title" tabindex="-1">Find your table</h1>
      <p class="g4-page-sub">${reception ? `Reception, ${esc(fmtDate(reception.startTime,{weekday:'long'}))} at ${esc(venue ? venue.name : "")}. Tables open at 7:00 PM.` : ""}</p>
    </header>
    ${seatFinderHtml()}
    <details class="g4-browse is-room"><summary>See the room</summary>${hallPlanSvg(null)}</details>`;
  wireSeatFinders(el);
}
function isSeatingRoute(){ return /\/seating\/?$/.test(location.pathname); }
function renderSeatingPage(){
  document.title = "Find Your Table · Anika & Jay Demo";
  applyWeddingMoment(guestMoment());
  document.getElementById("app").innerHTML = `<div class="g4 is-standalone-seating">
    <div class="g4-wash" aria-hidden="true"></div>
    <main class="g4-seat-shell" id="g4-main">
      <p class="g4-brand is-static" aria-hidden="true">${sealHtml()}<span class="g4-brand-name">${coupleTitleHtml()}</span></p>
      <h1 class="g4-page-title">Find your table</h1>
      <p class="g4-page-sub">Type your name and we’ll show you where you’re sitting.</p>
      ${seatFinderHtml({label:"Guest name"})}
      <a class="g4-textlink" href="/">${UI.back} The wedding website</a>
    </main></div>`;
  wireSeatFinders(document);
  document.querySelector(".g4-input")?.focus({preventScroll:true});
}

/* ---------------------------- Ceremony guide ---------------------------- */
/* A page of the app: readable in the sun, printable at home, and during the
   ceremony it follows along. Times match the Ops run of show. */
const GUIDE_DAY = "2027-06-12";
const GUIDE_RITUALS = [
  {at:"09:00", name:"Baraat", gloss:"The groom’s procession", text:"Jay arrives with his family to music and the dhol. Everyone is welcome to dance him in; the procession sets its own pace.", look:"Keep to the sides of the drive so the procession can pass."},
  {at:"09:45", name:"Milni & Ponkhvu", gloss:"Welcome at the door", text:"The two families meet and embrace. Anika’s mother greets Jay with a small blessing and, by tradition, playfully tries to catch his nose.", look:"Watch the doorway. It’s quick and usually gets a laugh."},
  {at:"10:15", name:"Ganesh Pooja", gloss:"A beginning without obstacles", text:"A short prayer to Ganesh opens the ceremony under the mandap.", look:"Find a seat. The ceremony itself begins here."},
  {at:"10:55", name:"Kanya Aagman", gloss:"The bride’s entrance", text:"Anika is brought to the mandap by her maternal uncles. Guests stand as she enters.", look:"Stand when the music changes."},
  {at:"11:00", name:"Jaimala", gloss:"Exchange of garlands", text:"Anika and Jay garland each other, accepting one another in front of everyone here.", look:"Cousins sometimes lift the couple so the other can’t reach."},
  {at:"11:10", name:"Kanyadaan", gloss:"A blessing from her parents", text:"Anika’s parents place her hand in Jay’s and give their blessing to the marriage.", look:"One of the quietest moments of the morning."},
  {at:"11:20", name:"Hasta Melap", gloss:"Hands joined, knot tied", text:"Their hands are joined and their scarves are knotted together, a symbol of the bond.", look:"Look for the knot; it stays tied through the pheras."},
  {at:"11:30", name:"Mangal Phera", gloss:"Four circles of the fire", text:"Four rounds of the sacred fire, one for each aim of a shared life: duty, prosperity, love and liberation.", look:"Count the rounds. Phones down if you can; our photographers have it."},
  {at:"11:40", name:"Saptapadi", gloss:"Seven steps, seven promises", text:"Seven steps taken together, each with a promise about the life they are beginning.", look:"Each step is marked with a small mound of rice."},
  {at:"11:48", name:"Sindoor & Mangalsutra", gloss:"Marks of marriage", text:"Jay places sindoor in Anika’s hair parting and ties the mangalsutra around her neck.", look:"This is the moment they are married."},
  {at:"11:52", name:"Aashirwad", gloss:"Blessings", text:"Elders bless the couple and guests shower them with rice and petals.", look:"Petals are handed out along the aisle just before."},
  {at:"12:00", name:"Lunch & group photos", gloss:"Photos by group number", text:"Lunch is served. Photos are taken by group; you can find your group number on this site.", look:"Listen for your group number."},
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
  return GUIDE_RITUALS.map((r,i)=>`<li class="g4-rite ${i===cur?'is-now':''} ${cur>=0 && i<cur?'is-past':''}" id="rite-${i}">
      <span class="g4-rite-time">${fmtTime(guideTime(r))}</span>
      <div class="g4-rite-body"><h3 class="g4-rite-name">${esc(r.name)}${i===cur?'<span class="g4-now">Now</span>':''}</h3><p class="g4-rite-gloss">${esc(r.gloss)}</p>
        <details class="g4-rite-more" ${i===cur ? "open" : ""}><summary>About this ritual</summary><p>${esc(r.text)}</p><p class="g4-rite-look"><b>Look for:</b> ${esc(r.look)}</p></details></div>
    </li>`).join("");
}
function renderGuide(el){
  const spotted = guideSpotted();
  const cur = guideCurrentIndex();
  const wedding = ev("event_wedding");
  const venue = wedding ? venueOf(wedding.venueId) : null;
  el.innerHTML = `
    <a class="g4-back" href="#/more" data-back='{"view":"more"}' data-key="guide-back">${UI.back}<span>Back</span></a>
    <header class="g4-page-head">
      <h1 class="g4-page-title" tabindex="-1">The ceremony</h1>
      <p class="g4-page-sub">Saturday, June 12${venue ? ` · ${esc(venue.name)}` : ""}. How to follow a Gujarati Hindu wedding, ritual by ritual.</p>
      <div class="g4-guide-actions">
        ${cur >= 0 ? `<a class="g4-primary is-small" href="#rite-${cur}" data-guide-jump="${cur}"><span class="lbl"><span>Now: ${esc(GUIDE_RITUALS[cur].name)}</span>${UI.arrow}</span></a>` : ""}
        <button type="button" class="g4-secondary is-small" data-guide-print><span class="lbl">${UI.print}<span>Print or save as PDF</span></span></button>
      </div>
    </header>
    <section class="g4-section" aria-labelledby="g-before"><h2 class="g4-h2" id="g-before">Before you arrive</h2>
      <ul class="g4-tips">
        <li><b>Arrive by 8:45 AM.</b> Breakfast starts at 8:30 and the Baraat at 9:00.</li>
        <li><b>Shoes come off</b> at the mandap steps. There are racks on both sides.</li>
        <li><b>Wear color.</b> Red and white are for the couple and their parents; any other color is welcome.</li>
        <li><b>The ceremony runs about two hours.</b> Water and fans are by the seating. Feel free to step out between rituals.</li>
      </ul>
    </section>
    <section class="g4-section" aria-labelledby="g-order"><h2 class="g4-h2" id="g-order">The order of the morning</h2>
      <ol class="g4-rites" id="g4-rites">${guideRitualsHtml()}</ol>
    </section>
    <section class="g4-section" aria-labelledby="g-us"><h2 class="g4-h2" id="g-us">About us</h2>
      <p class="g4-prose">We met in line for the last two tickets to a sold-out concert and agreed to split them. Seven years, three cities and one very patient dog later, here we are. <em>(A fictional story for a fictional couple.)</em></p>
    </section>
    <section class="g4-section" aria-labelledby="g-fun"><h2 class="g4-h2" id="g-fun">Something to look for</h2>
      <p class="g4-prose is-quiet">Six small moments. Check them off as you spot them.</p>
      <ul class="g4-spots">${GUIDE_SPOTS.map(s=>`<li><label class="g4-spot"><input type="checkbox" data-spot="${s.id}" ${spotted.has(s.id)?"checked":""}><span class="g4-spot-box" aria-hidden="true">${UI.check}</span><span>${esc(s.text)}</span></label></li>`).join("")}</ul>
      <p class="g4-spot-done" data-spot-done ${spotted.size === GUIDE_SPOTS.length ? "" : "hidden"}>You didn’t miss a thing.</p>
    </section>`;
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

/* ---------------------------- More ---------------------------- */
let installDismissed = false;
function isGuestStandalone(){ return navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches); }
function installPlatform(){
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(navigator.userAgent);
  if((!apple && !android) || isGuestStandalone() || installDismissed) return null;
  try{ if(localStorage.getItem('wedding_guest_install_dismissed') === '1') return null; }catch(e){}
  return android ? "android" : "apple";
}
function renderMore(el){
  const hashtag = data.wedding.hashtag;
  const install = installPlatform();
  el.innerHTML = `
    <header class="g4-page-head"><h1 class="g4-page-title" tabindex="-1">More</h1></header>
    <nav class="g4-list" aria-label="More">
      <a class="g4-list-row" href="#/places" data-route='{"view":"places"}' data-key="more-places"><span><b>Venues &amp; travel</b><small>Addresses, parking and shuttles</small></span>${UI.chev}</a>
      <a class="g4-list-row" href="#/guide" data-route='{"view":"guide"}' data-key="more-guide"><span><b>Ceremony guide</b><small>Follow each ritual on Saturday morning</small></span>${UI.chev}</a>
      <a class="g4-list-row" href="#/groups" data-route='{"view":"groups"}' data-key="more-groups"><span><b>Photo groups</b><small>Find your group for photos after lunch</small></span>${UI.chev}</a>
    </nav>
    ${hashtag ? `<section class="g4-share" aria-labelledby="g4-share-title">
      <h2 class="g4-h2" id="g4-share-title">Share your photos</h2>
      <p class="g4-prose is-quiet">Tag what you post so everyone can find it.</p>
      <div class="g4-share-row"><span class="g4-hashtag" data-hashtag-text>${esc(hashtag)}</span>${actionHtml({label:"Copy", copy:true}, "g4-secondary is-small", "more-copy")}</div>
    </section>` : ""}
    <nav class="g4-list is-quiet" aria-label="This site">
      ${install ? `<button type="button" class="g4-list-row" data-install="${install}" data-key="more-install" aria-haspopup="dialog"><span><b>Add to your Home Screen</b><small>Open it like an app, no download</small></span>${UI.chev}</button>` : ""}
      ${isGuestStandalone() ? `<button type="button" class="g4-list-row" data-refresh data-key="more-refresh"><span><b>Refresh the schedule</b><small>Get the latest times</small></span>${UI.chev}</button>` : ""}
      ${isPreviewMode() ? `<button type="button" class="g4-list-row" data-demo-open data-key="more-demo" aria-haspopup="dialog"><span><b>About this demo</b><small>Fictional wedding · change the demo clock</small></span>${UI.chev}</button>` : ""}
    </nav>
    <p class="g4-colophon">${sealHtml()}<span>${esc(data.wedding.coupleNames)} · ${fmtDate(weddingWeekBounds().start+"T00:00:00",{month:'long', year:'numeric'})} · ${esc(data.wedding.city || "")}</span></p>`;
}
function renderPlaces(el){
  const t = now().getTime();
  el.innerHTML = `
    <a class="g4-back" href="#/more" data-back='{"view":"more"}' data-key="places-back">${UI.back}<span>More</span></a>
    <header class="g4-page-head"><h1 class="g4-page-title" tabindex="-1">Venues &amp; travel</h1>
      <p class="g4-page-sub">Four places, all a short drive apart in ${esc(data.wedding.city || "town")}.</p></header>
    ${data.venues.map(v=>{
      const here = guestEvents().filter(e=>e.venueId === v.id);
      const shuttles = allTransportation().filter(s=>isGuestFacingTransportation(s) && (s.destinationVenueId === v.id || s.pickupVenueId === v.id));
      return `<section class="g4-venue" aria-labelledby="v-${v.id}" data-accent="${eventAccent(here[0])}">
        <h2 class="g4-venue-name" id="v-${v.id}">${esc(v.name)}</h2>
        <p class="g4-venue-for">${here.map(e=>`${esc(e.title)} · ${esc(fmtDate(e.startTime,{weekday:'short'}))}`).join("<br>")}</p>
        ${venueRowsHtml(v, shuttles, t)}
      </section>`; }).join("")}`;
}
function venueRowsHtml(v, shuttles, t){
  return `<dl class="g4-rows">
      ${v.address ? `<div><dt>Address</dt><dd>${esc(v.address)}</dd></div>` : ""}
      ${v.parking ? `<div><dt>Parking</dt><dd>${esc(v.parking)}</dd></div>` : ""}
      ${shuttles.map(s=>`<div><dt>Shuttle</dt><dd>${esc(s.guestInstructions || `${fmtTime(s.departureTime)} from ${venueOf(s.pickupVenueId)?.name || "the lobby"}`)}</dd></div>`).join("")}
      ${v.arrivalNote ? `<div><dt>When you arrive</dt><dd>${esc(v.arrivalNote)}</dd></div>` : ""}
    </dl>
    ${venueHasUsableAddress(v) ? `<a class="g4-secondary is-small" href="https://maps.google.com/?q=${encodeURIComponent(v.address)}" target="_blank" rel="noopener"><span class="lbl"><span>Open in Maps</span>${UI.arrow}</span><span class="visually-hidden"> (opens in a new tab)</span></a>` : ""}`;
}
function renderGroups(el){
  const groups = data.photoGroups || [];
  el.innerHTML = `
    <a class="g4-back" href="#/more" data-back='{"view":"more"}' data-key="groups-back">${UI.back}<span>Back</span></a>
    <header class="g4-page-head"><h1 class="g4-page-title" tabindex="-1">Photo groups</h1>
      <p class="g4-page-sub">After lunch on Saturday, photos are taken by group. Find yours so you’re ready when it’s called.</p></header>
    <label class="g4-field-label" for="g4-group-q">Your name</label>
    <div class="g4-field">${UI.search}<input id="g4-group-q" class="g4-input" type="search" placeholder="Search by name or group" autocomplete="off" enterkeyhint="search"></div>
    <div class="g4-groups">${groups.map(r=>{
      const parts = /^(Group\s+\d+)\s+[—·]\s+(.+)$/.exec(r.title);
      return `<details class="g4-group" data-group-text="${esc([r.title,...r.names].join(" ").toLowerCase())}"><summary><span class="g4-group-num">${esc(parts ? parts[1] : r.title)}</span><span class="g4-group-who">${esc(parts ? parts[2] : "")}</span><span class="g4-group-count">${r.names.length}</span></summary><ul>${r.names.map(n=>`<li>${esc(n)}</li>`).join("")}</ul></details>`;
    }).join("")}</div>
    <p class="g4-none" data-group-empty ${groups.length ? "hidden" : ""}>${groups.length ? "No matching names. Try just a first name." : "Details coming soon."}</p>`;
  const input = el.querySelector("#g4-group-q");
  input.addEventListener("input", ()=>{
    const q = input.value.trim().toLowerCase();
    let visible = 0;
    el.querySelectorAll("[data-group-text]").forEach(row=>{
      row.hidden = !row.getAttribute("data-group-text").includes(q);
      row.open = !!q && !row.hidden;
      if(!row.hidden) visible++;
    });
    el.querySelector("[data-group-empty]").hidden = visible > 0;
  });
}

/* ---------------------------- Sheets ---------------------------- */
/* One <dialog>: a bottom sheet on phones, a quiet panel on wide screens.
   Escape, the close button, a tap outside or a downward swipe close it, and
   focus goes back to what opened it. */
let sheetOpener = null;
function openSheet(kicker, title, body, opener, accent, wire){
  const dlg = document.getElementById("g4-sheet");
  if(!dlg) return;
  sheetOpener = opener || document.activeElement;
  if(accent) dlg.setAttribute("data-accent", accent); else dlg.removeAttribute("data-accent");
  const k = document.getElementById("g4-sheet-kicker");
  k.textContent = kicker || ""; k.hidden = !kicker;
  document.getElementById("g4-sheet-title").textContent = title;
  document.getElementById("g4-sheet-body").innerHTML = body;
  if(!dlg.open){ dlg.showModal(); document.documentElement.classList.add("g4-locked"); }
  dlg.querySelector(".g4-sheet-body").scrollTop = 0;
  dlg.querySelector("[data-sheet-close]").focus({preventScroll:true});
  if(wire) wire(dlg);
}
function closeSheet(){
  const dlg = document.getElementById("g4-sheet");
  if(!dlg || !dlg.open) return;
  if(reducedMotion()){ dlg.close(); return; }
  dlg.classList.add("is-closing");
  setTimeout(()=>{ dlg.classList.remove("is-closing"); dlg.close(); }, 170);
}
function wireSheet(){
  const dlg = document.getElementById("g4-sheet");
  if(!dlg) return;
  dlg.addEventListener("close", ()=>{
    document.documentElement.classList.remove("g4-locked");
    const o = sheetOpener; sheetOpener = null;
    if(o && document.contains(o)) o.focus({preventScroll:true});
    else { const key = o && o.getAttribute && o.getAttribute("data-key"); const t = key && document.querySelector(`[data-key="${CSS.escape(key)}"]`); t?.focus({preventScroll:true}); }
  });
  dlg.addEventListener("cancel", e=>{ e.preventDefault(); closeSheet(); });
  dlg.addEventListener("click", e=>{ if(e.target === dlg) closeSheet(); });
  /* Swipe down on the grip or header to dismiss, like a native sheet. */
  let y0 = null;
  const head = dlg.querySelector(".g4-sheet-grip");
  const inner = dlg.querySelector(".g4-sheet-inner");
  [head, dlg.querySelector(".g4-sheet-head")].forEach(h=>{
    h.addEventListener("touchstart", e=>{ y0 = e.touches[0].clientY; }, {passive:true});
    h.addEventListener("touchmove", e=>{ if(y0 === null) return; const dy = Math.max(0, e.touches[0].clientY - y0); inner.style.setProperty("--drag", `${dy}px`); }, {passive:true});
    h.addEventListener("touchend", e=>{ if(y0 === null) return; const dy = (e.changedTouches[0].clientY - y0); y0 = null; inner.style.removeProperty("--drag"); if(dy > 80) closeSheet(); });
  });
}
function venueSheet(venueId, opener){
  const v = venueOf(venueId);
  if(!v) return;
  const t = now().getTime();
  const here = guestEvents().filter(e=>e.venueId === v.id);
  const shuttles = allTransportation().filter(s=>isGuestFacingTransportation(s) && (s.destinationVenueId === v.id || s.pickupVenueId === v.id) && new Date(s.departureTime).getTime() > t - 60*60000);
  const body = `${venueRowsHtml(v, shuttles, t)}
    ${venueHasUsableAddress(v) ? "" : `<p class="g4-fine">Map links are off in this demo because the addresses are fictional. On a real wedding site, this opens your maps app.</p>`}
    ${here.length ? `<p class="g4-fine">${here.map(e=>`${esc(e.title)} · ${esc(fmtDate(e.startTime,{weekday:'long'}))} ${fmtTime(e.startTime)}`).join("<br>")}</p>` : ""}`;
  openSheet("Getting there", v.name, body, opener, eventAccent(here[0]));
}
function momentSheet(itemId, opener){
  const it = tlItem(itemId);
  if(!it) return;
  const e = ev(it.eventId);
  const v = e ? venueOf(e.venueId) : null;
  const curr = isGuestMomentCurrent(it), past = !curr && now().getTime() >= spanEndOf(it);
  const subs = Array.isArray(it.guestSubMoments) && it.guestSubMoments.length ? `<h3 class="g4-sub">In order</h3><ol class="g4-plain-list">${it.guestSubMoments.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>` : "";
  const cd = !curr && !past && isSameDay(new Date(it.time), now()) ? humanCountdown(it.time) : "";
  const onEventPage = (state.route||{}).view === "event" && state.route.eventId === (e && e.id);
  const body = `<p class="g4-sheet-when">${curr ? '<span class="g4-now">Now</span> ' : past ? '<span class="g4-earlier">Earlier</span> ' : ""}${esc(fmtDate(it.time,{weekday:'long'}))}, ${momentRangeLabel(it)}${cd ? ` · ${cd}` : ""}</p>
      ${it.guestNote ? `<p class="g4-sheet-lede">${esc(it.guestNote)}</p>` : ""}
      ${subs}
      ${v ? `<p class="g4-sheet-place"><button type="button" class="g4-place" data-venue="${esc(v.id)}">${UI.pin}<span>${esc(v.name)}</span><span class="visually-hidden">: address and parking</span></button></p>` : ""}
      ${e && !onEventPage ? `<a class="g4-textlink" href="${routeHash({view:'event', eventId:e.id})}" data-route='${esc(JSON.stringify({view:"event", eventId:e.id}))}' data-sheet-then>The ${esc(e.title)} program ${UI.arrow}</a>` : ""}`;
  openSheet(e ? e.title : "", vidhiStripSidePrefix(displayTitle(it)), body, opener, eventAccent(e));
}
function eventSheet(eventId, opener){
  const e = ev(eventId);
  if(!e) return;
  const v = venueOf(e.venueId);
  const items = guestTimelineForEvent(e.id);
  const body = `<p class="g4-sheet-when">${esc(fmtDate(e.startTime,{weekday:'long',month:'long',day:'numeric'}))}, ${eventRangeLabel(e)}</p>
      <p class="g4-sheet-lede">${esc(eventLine(e))}</p>
      ${items.length ? `<ol class="g4-plain-list is-timed">${items.slice(0,5).map(it=>`<li><span>${fmtTime(it.time)}</span>${esc(vidhiStripSidePrefix(displayTitle(it)))}</li>`).join("")}${items.length > 5 ? `<li class="g4-quiet"><span></span>and ${items.length - 5} more</li>` : ""}</ol>` : ""}
      ${v ? `<p class="g4-sheet-place"><button type="button" class="g4-place" data-venue="${esc(v.id)}">${UI.pin}<span>${esc(v.name)}</span><span class="visually-hidden">: address and parking</span></button></p>` : ""}
      <a class="g4-textlink" href="${routeHash({view:'event', eventId:e.id})}" data-route='${esc(JSON.stringify({view:"event", eventId:e.id}))}' data-sheet-then>The full program ${UI.arrow}</a>`;
  openSheet(relativeDayPhrase(e.startTime), e.title, body, opener, eventAccent(e));
}
function installSheet(kind, opener){
  const steps = kind === "android"
    ? `<ol class="g4-plain-list"><li>Open this site in Chrome. If you scanned the QR code in another app, use its menu to open in Chrome first.</li><li>Tap the three-dot menu, then <b>Add to Home screen</b> or <b>Install</b>.</li><li>Confirm with <b>Install</b> or <b>Add</b>.</li></ol><p class="g4-fine">A shortcut may open in Chrome rather than its own window. That’s fine.</p>`
    : `<ol class="g4-plain-list"><li>Open this site in Safari.</li><li>Tap Share (the square with an arrow). It may be inside the More menu.</li><li>Choose <b>Add to Home Screen</b>, leave <b>Open as Web App</b> on if you see it, and tap <b>Add</b>.</li></ol>`;
  openSheet("This site", "Add to your Home Screen", `${steps}<p class="g4-fine">No download or account needed.</p><button type="button" class="g4-textlink" data-install-dismiss>Don’t suggest this again</button>`, opener, null, dlg=>{
    dlg.querySelector("[data-install-dismiss]")?.addEventListener("click", ()=>{
      installDismissed = true;
      try{ localStorage.setItem('wedding_guest_install_dismissed', '1'); }catch(e){}
      closeSheet(); if((state.route||{}).view === "more") renderView(false);
    });
  });
}

/* ---------------------------- Demo clock ---------------------------- */
function opsMomentLink(){
  /* On the portfolio, Guest and Ops sit side by side under /demos/. The link
     carries only a timestamp; nothing from this browser goes with it. */
  if(!state.simDate || !/\/demos\/wedding-guest(?:\.html)?\/?$/.test(location.pathname)) return "";
  return `<a class="g4-textlink" href="${location.pathname.replace(/wedding-guest(\.html)?\/?$/, "wedding-ops$1")}?at=${encodeURIComponent(localDateTimeValue(now()))}">See this moment in Ops ${UI.arrow}</a>`;
}
function demoSheet(opener){
  const cur = state.simDate ? localDateTimeValue(now()) : "";
  const groups = [...new Set(GUEST_DEMO_PRESETS.map(p=>p.group))];
  const groupName = {Thu:"Thursday", Fri:"Friday", Sat:"Saturday", Sun:"Sunday"};
  const body = `<p class="g4-sheet-lede">A portfolio demo: the wedding, the people and the places are fictional. Privacy-preserving regional analytics are on; nothing you type leaves this browser.</p>
      <h3 class="g4-sub">See another moment</h3>
      ${groups.map(g=>`<div class="g4-moment-group"><p class="g4-moment-day">${esc(groupName[g] || g)}</p><div class="g4-moment-chips">${GUEST_DEMO_PRESETS.filter(p=>p.group===g).map(p=>`<button type="button" class="g4-chip ${p.value===cur?'is-on':''}" data-demo-at="${p.value}" ${p.value===cur?'aria-current="true"':''}><span>${esc(p.label)}</span><small>${esc(fmtTime(new Date(p.value)))}</small></button>`).join("")}</div></div>`).join("")}
      <h3 class="g4-sub"><label for="g4-demo-custom">Or pick a date and time</label></h3>
      <div class="g4-demo-custom"><input id="g4-demo-custom" type="datetime-local" value="${localDateTimeValue(now())}"><button class="g4-secondary is-small" id="g4-demo-apply" type="button"><span class="lbl"><span>Go</span></span></button></div>
      <div class="g4-demo-foot"><button class="g4-textlink" id="g4-demo-live" type="button" ${state.simDate ? "" : "disabled"}>Use the real time</button>${opsMomentLink()}</div>`;
  openSheet("Demo clock", state.simDate ? `${fmtDate(now(),{weekday:'long'})}, ${fmtTime(now())}` : "Real time", body, opener, null, dlg=>{
    const setDemo = value=>{
      if(value === null){ state.simDate = null; try{ localStorage.setItem(LS_KEYS.SIM_DATE, "real"); }catch(e){} }
      else { const d = new Date(value); if(Number.isNaN(d.getTime())) return; state.simDate = d; try{ localStorage.setItem(LS_KEYS.SIM_DATE, d.toISOString()); }catch(e){} }
      sheetOpener = null;
      closeSheet();
      document.documentElement.classList.add("g4-moment-change");
      setTimeout(()=>document.documentElement.classList.remove("g4-moment-change"), 900);
      state.scheduleDay = null;
      if((state.route||{}).view !== "home") navigate({view:"home"});
      else { updateChrome(); renderView(true); }
      updateChrome();
      setTimeout(()=>document.querySelector(".g4-demo:not([hidden])")?.focus({preventScroll:true}), 200);
      liveStatus(state.simDate ? `Demo clock set to ${fmtDate(now(),{weekday:'long'})}, ${fmtTime(now())}` : "Demo clock set to the real time");
    };
    dlg.querySelectorAll("[data-demo-at]").forEach(b=>b.addEventListener("click", ()=>setDemo(b.getAttribute("data-demo-at"))));
    dlg.querySelector("#g4-demo-apply")?.addEventListener("click", ()=>setDemo(dlg.querySelector("#g4-demo-custom").value));
    dlg.querySelector("#g4-demo-live")?.addEventListener("click", ()=>setDemo(null));
  });
}

/* ---------------------------- Hashtag ---------------------------- */
async function copyHashtagWithAck(btn){
  await copyHashtag(btn.closest(".g4-share") || btn.closest("section") || btn);
  btn.classList.add("is-done");
  petalBurst(btn);
  clearTimeout(btn._ackTimer);
  btn._ackTimer = setTimeout(()=>btn.classList.remove("is-done"), 2200);
}

/* ---------------------------- Events ---------------------------- */
function wireGlobal(){
  document.addEventListener("click", e=>{
    if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const t = e.target.closest("[data-sheet-close],[data-venue],[data-moment],[data-event-sheet],[data-demo-open],[data-install],[data-refresh],[data-copy-hashtag],[data-day],[data-back],[data-route],[data-tab],[data-sub],[data-nav-home]");
    if(!t || !document.querySelector(".g4")) return;
    const inSheet = !!t.closest("#g4-sheet");
    const opener = inSheet ? sheetOpener : t;
    if(t.hasAttribute("data-sheet-close")){ closeSheet(); return; }
    if(t.hasAttribute("data-copy-hashtag")){ e.preventDefault(); copyHashtagWithAck(t); return; }
    if(t.hasAttribute("data-venue")){ e.preventDefault(); venueSheet(t.getAttribute("data-venue"), opener); return; }
    if(t.hasAttribute("data-moment")){ e.preventDefault(); momentSheet(t.getAttribute("data-moment"), opener); return; }
    if(t.hasAttribute("data-event-sheet")){ e.preventDefault(); eventSheet(t.getAttribute("data-event-sheet"), opener); return; }
    if(t.hasAttribute("data-demo-open")){ e.preventDefault(); demoSheet(t); return; }
    if(t.hasAttribute("data-install")){ e.preventDefault(); installSheet(t.getAttribute("data-install"), t); return; }
    if(t.hasAttribute("data-refresh")){ e.preventDefault(); window.location.reload(); return; }
    if(t.hasAttribute("data-day")){
      e.preventDefault();
      state.scheduleDay = t.getAttribute("data-day");
      const days = guestDayGroups().map(d=>d.id);
      const dir = Math.sign(days.indexOf(state.scheduleDay) - days.indexOf((state.route||{}).day || defaultScheduleDay()));
      history.replaceState(null, "", routeHash({view:"schedule", day: state.scheduleDay === defaultScheduleDay() ? null : state.scheduleDay}));
      state.route = parseRoute();
      const y = window.scrollY;
      renderView(false);
      window.scrollTo(0, y);
      const panel = document.getElementById("g4-day-panel");
      if(panel && !reducedMotion()){ panel.classList.add(dir < 0 ? "from-left" : "from-right"); }
      document.querySelector(`[data-day="${CSS.escape(state.scheduleDay)}"]`)?.focus({preventScroll:true});
      liveStatus(`Showing ${dayLabelLong(state.scheduleDay)}`);
      return;
    }
    if(t.hasAttribute("data-back")){ e.preventDefault(); goBack(JSON.parse(t.getAttribute("data-back"))); return; }
    if(t.hasAttribute("data-route")){
      e.preventDefault();
      const route = JSON.parse(t.getAttribute("data-route"));
      if(t.hasAttribute("data-sheet-then") || inSheet){ sheetOpener = null; closeSheet(); }
      navigate(route, {replace: t.hasAttribute("data-replace")});
      if(t.hasAttribute("data-focus-seat")) document.querySelector("#g4-view .g4-input")?.focus({preventScroll:true});
      return;
    }
    if(t.hasAttribute("data-tab") || t.hasAttribute("data-sub") || t.hasAttribute("data-nav-home")){
      e.preventDefault();
      const id = t.getAttribute("data-tab") || t.getAttribute("data-sub") || "home";
      if(id === "schedule") state.scheduleDay = null;
      /* Tapping the tab you're already on takes you to its top level. */
      navigate({view:id === "home" ? "home" : id});
      return;
    }
  });
  document.addEventListener("keydown", e=>{
    const tab = e.target.closest && e.target.closest(".g4-day");
    if(!tab || !["ArrowLeft","ArrowRight","Home","End"].includes(e.key)) return;
    const tabs = [...document.querySelectorAll(".g4-day")];
    const i = tabs.indexOf(tab);
    const j = e.key === "Home" ? 0 : e.key === "End" ? tabs.length-1 : Math.max(0, Math.min(tabs.length-1, i + (e.key === "ArrowRight" ? 1 : -1)));
    e.preventDefault();
    tabs[j].click();
  });
  window.addEventListener("popstate", ()=>{ navDepth = Math.max(0, navDepth-1); applyRoute(true); });
  /* The tab bar steps aside while the on-screen keyboard is up. */
  const vv = window.visualViewport;
  if(vv){
    const check = ()=>{
      const open = window.innerHeight - vv.height > 140 && document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      document.documentElement.classList.toggle("kb-open", !!open);
    };
    vv.addEventListener("resize", check);
    document.addEventListener("focusout", ()=>setTimeout(check, 120));
  }
}

/* ---------------------------- The clock ---------------------------- */
/* Every 30 seconds the page catches up with the time. When the moment on
   Today changes, the new one arrives with a short fade; otherwise only the
   small living parts (countdowns, the Now marks) change in place. */
function refreshClock(){
  if(document.hidden || isSeatingRoute() || !document.querySelector(".g4")) return;
  const dlg = document.getElementById("g4-sheet");
  if(dlg && dlg.open) return;
  updateChrome();
  const view = (state.route||{}).view;
  const el = document.getElementById("g4-view");
  if(view === "home" && el){
    const old = el.querySelector("[data-home-key]")?.getAttribute("data-home-key");
    const tmp = document.createElement("div"); tmp.innerHTML = homeHtml();
    const fresh = tmp.firstElementChild;
    if(!old || old !== fresh.getAttribute("data-home-key")){
      const focusKey = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute("data-key");
      renderHome(el);
      el.querySelector(".g4-home")?.classList.add("is-arriving");
      if(focusKey) document.querySelector(`[data-key="${CSS.escape(focusKey)}"]`)?.focus({preventScroll:true});
      liveStatus(`${el.querySelector(".g4-eyebrow")?.textContent || ""}: ${el.querySelector(".g4-title")?.textContent || ""}`);
    } else {
      [".g4-when",".g4-next",".g4-count",".g4-tracks",".g4-merge"].forEach(sel=>{
        const a = el.querySelector(".g4-home " + sel), b = fresh.querySelector(sel);
        if(a && b && a.outerHTML !== b.outerHTML && !a.contains(document.activeElement)) a.replaceWith(b);
      });
      const aside = el.querySelector(".g4-aside");
      if(aside){ const t2 = document.createElement("div"); t2.innerHTML = todayAsideHtml(); if(t2.firstElementChild && aside.innerHTML !== t2.firstElementChild.innerHTML && !aside.contains(document.activeElement)) aside.replaceWith(t2.firstElementChild); }
    }
  }
  if(view === "guide"){
    const list = document.getElementById("g4-rites");
    const html = guideRitualsHtml();
    if(list && list.innerHTML !== html && !list.contains(document.activeElement)){ list.innerHTML = html; list.querySelector(".g4-rite.is-now")?.classList.add("is-arriving"); }
  }
  if(view === "event") updateHtml("g4-camera", livePhotoHtml(state.route.eventId));
  document.querySelectorAll("[data-clock-moment]").forEach(row=>{
    const item = tlItem(row.getAttribute("data-clock-moment"));
    if(!item) return;
    const cur = isGuestMomentCurrent(item);
    const past = !cur && now().getTime() >= spanEndOf(item);
    if(cur && !row.classList.contains("is-now")) row.classList.add("is-arriving");
    row.classList.toggle("is-now", cur);
    row.classList.toggle("is-past", past);
    const title = row.querySelector(".g4-moment-title");
    const tag = row.querySelector(".g4-moment-title .g4-now");
    if(cur && !tag) title?.insertAdjacentHTML("beforeend", '<span class="g4-now">Now</span>');
    if(!cur && tag) tag.remove();
  });
  document.querySelectorAll("[data-status-event]").forEach(link=>{
    const e = ev(link.getAttribute("data-status-event"));
    if(!e) return;
    const st = eventStatus(e);
    ["is-live","is-upcoming","is-past"].forEach(c=>link.classList.toggle(c, c === "is-"+st));
  });
}
function updateHtml(id, html){
  const target = document.getElementById(id);
  if(!target || target.innerHTML === html || target.contains(document.activeElement)) return;
  target.innerHTML = html;
}

/* Kept for parity with earlier builds' entry points. */
function renderActiveView(){ renderView(false); }

function boot(){
  loadPersisted();
  if(isSeatingRoute()){ renderSeatingPage(); return; }
  wireGlobal();
  renderShell();
  applyRoute(false);
  setInterval(refreshClock, 30000);
  document.addEventListener("visibilitychange", refreshClock);
}
document.addEventListener("DOMContentLoaded", boot);
})();

