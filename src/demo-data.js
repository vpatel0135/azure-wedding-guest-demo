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
