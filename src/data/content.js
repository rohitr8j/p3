export const CITIES = [
  {
    id: 'jaipur',
    name: 'Jaipur',
    region: 'Rajasthan',
    population: 4207000,
    coords: '26.9124° N, 75.7873° E',
    image: './assets/jaipur-hawa.jpg',
    caption: 'Pink sandstone latticework catching the desert wind.'
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    region: 'Uttar Pradesh',
    population: 1746000,
    coords: '25.3176° N, 82.9739° E',
    image: './assets/varanasi-ghats.jpg',
    caption: 'Stone ghats where dawn lamps drift upon the Ganga.'
  },
  {
    id: 'hampi',
    name: 'Hampi',
    region: 'Karnataka',
    population: 128400,
    coords: '15.3350° N, 76.4600° E',
    image: './assets/hampi-chariot.jpg',
    caption: 'Granite boulders and carved stone chariots under open skies.'
  },
  {
    id: 'udaipur',
    name: 'Udaipur',
    region: 'Rajasthan',
    population: 612000,
    coords: '24.5854° N, 73.7125° E',
    image: './assets/udaipur-palace.jpg',
    caption: 'White marble palaces floating on quiet Pichola waters.'
  },
  {
    id: 'abhaneri',
    name: 'Abhaneri',
    region: 'Rajasthan',
    population: 89200,
    coords: '27.0072° N, 76.6064° E',
    image: './assets/stepwell-chandbaori.jpg',
    caption: 'Three thousand symmetrical steps descending into cool shadow.'
  },
  {
    id: 'kashmir',
    name: 'Srinagar',
    region: 'Jammu & Kashmir',
    population: 1698000,
    coords: '34.0837° N, 74.7973° E',
    image: './assets/lotus-pond.jpg',
    caption: 'Floating gardens of sacred lotus across mirror lakes.'
  }
];

export const INTRO_VERSES = [
  {
    native: 'मैं जन्मी हूँ खिलते कमलों के बीच,',
    english: '(I was born among blooming lotuses,)'
  },
  {
    native: 'ऊँचे पर्वतों, घाटों और जीवंत गलियों में।',
    english: '(Between high peaks, river ghats, and living alleys.)'
  },
  {
    native: 'जहाँ हर सुबह राग और धूप से जागती है,',
    english: '(Where every morning wakes to ragas and warm sunlight,)'
  },
  {
    native: 'और सदियाँ पत्थर में गीत बनकर बसती हैं।',
    english: '(And centuries dwell carved as songs in stone.)'
  }
];

export const TRAITS = [
  {
    english: 'Resilient',
    native: 'अडिग',
    note: 'Enduring through millennia of wind, monsoon, and renewal.'
  },
  {
    english: 'Radiant',
    native: 'तेजस्वी',
    note: 'Lit by brass lamps, saffron mornings, and warm hospitality.'
  },
  {
    english: 'Poetic',
    native: 'काव्यात्मक',
    note: 'A land of twenty-two tongues and a thousand living epics.'
  },
  {
    english: 'Timeless',
    native: 'अनंत',
    note: 'Where ancient craft breathes seamlessly beside tomorrow.'
  }
];

export const POSTCARD_STACK_INTRO = [
  { image: './assets/lotus-pond.jpg', label: 'Sacred Lotus', rotate: -7 },
  { image: './assets/stepwell-chandbaori.jpg', label: 'Chand Baori', rotate: 5 },
  { image: './assets/jaipur-hawa.jpg', label: 'Hawa Mahal', rotate: -3 },
  { image: './assets/varanasi-ghats.jpg', label: 'Kashi Ghats', rotate: 2 }
];

export const RAGA_TRACKS = [
  {
    id: 'yaman',
    title: 'Raga Yaman — Dusk',
    composer: 'Evening Classical Synthesis',
    duration: '01:48',
    scale: [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25]
  },
  {
    id: 'bhairavi',
    title: 'Raga Bhairavi — Dawn',
    composer: 'Morning Ghat Resonance',
    duration: '02:12',
    scale: [261.63, 277.18, 311.13, 349.23, 392.0, 415.3, 466.16, 523.25]
  }
];

export const FOOD_PANELS = [
  {
    word: 'FO[O]D:',
    image: './assets/thali-spices.jpg',
    note: 'Warmth in every spice',
    caption: 'Saffron, toasted cumin, and six rasas on gleaming brass.'
  },
  {
    word: 'CH[A][I]?',
    image: './assets/chai-bowl.jpg',
    note: 'Cardamom & ginger ♡',
    caption: 'Earthen kulhad chai steaming at first light.'
  },
  {
    word: 'TH[A]L[I]?',
    image: './assets/thali-spices.jpg',
    note: 'How not to love it? ♡',
    caption: 'Hand-rolled flatbread, fragrant dals, and heirloom recipes.'
  }
];

export const CREATORS = [
  {
    category: 'Design & Craft:',
    items: [
      { name: 'RAW MANGO', role: 'Handloom Textile House', location: 'New Delhi' },
      { name: 'SABYASACHI', role: 'Heritage Couture & Craft', location: 'Kolkata' },
      { name: 'GOOD EARTH', role: 'Contemporary Indian Craft', location: 'Mumbai' },
      { name: 'STUDIO LOTUS', role: 'Spatial & Cultural Design', location: 'New Delhi' }
    ]
  },
  {
    category: 'Architects:',
    items: [
      { name: 'BALKRISHNA DOSHI', role: 'Pritzker Laureate Pioneer', location: 'Ahmedabad' },
      { name: 'CHARLES CORREA', role: 'Modernist Civic Visionary', location: 'Mumbai' },
      { name: 'STUDIO MUMBAI', role: 'Crafted Architecture', location: 'Alibaug' },
      { name: 'SAMEEP PADORA', role: 'Contextual Urbanism', location: 'Mumbai' }
    ]
  },
  {
    category: 'Artists & Poets:',
    items: [
      { name: 'AMRITA SHER-GIL', role: 'Modernist Painter', location: 'Shimla' },
      { name: 'M.F. HUSAIN', role: 'Narrative Modernism', location: 'Mumbai' },
      { name: 'ANISH KAPOOR', role: 'Monumental Sculpture', location: 'Mumbai / London' },
      { name: 'BHARTI KHER', role: 'Contemporary Mixed Media', location: 'New Delhi' }
    ]
  }
];

export const OUTRO_VERSES = [
  {
    native: 'बढ़ती गई मैं, और समझती गई —',
    english: '(So I grew up and came to understand —)'
  },
  {
    native: 'यह इतिहास और गौरव है भारत का।',
    english: '(They are the living history and pride of India.)'
  },
  {
    native: 'और हमारे लोग — उनकी गर्मजोशी — सबसे ऊपर,',
    english: '(And our people — their warmth — above all else,)'
  },
  {
    native: 'यही सच्ची दौलत है हमारी माटी की।',
    english: '(Are the truest treasure of our soil.)'
  }
];

export const ARCHIVE_GALLERY = [
  { title: 'Hawa Mahal, Jaipur', year: '1799', image: './assets/jaipur-hawa.jpg' },
  { title: 'Ghats of Varanasi', year: 'Antiquity', image: './assets/varanasi-ghats.jpg' },
  { title: 'Stone Chariot, Hampi', year: '1513', image: './assets/hampi-chariot.jpg' },
  { title: 'Lake Palace, Udaipur', year: '1746', image: './assets/udaipur-palace.jpg' },
  { title: 'Chand Baori Stepwell', year: '800 CE', image: './assets/stepwell-chandbaori.jpg' },
  { title: 'Sacred Lotus Fields', year: 'Monsoon', image: './assets/lotus-pond.jpg' },
  { title: 'Himalayan Contours', year: 'North', image: './assets/himalayas-ridge.jpg' },
  { title: 'Botanical Folio', year: 'Archive', image: './assets/botanical-folio.jpg' }
];
