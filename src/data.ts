import { MenuItem, Location } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // --- SIGNATURE ROLLS ---
  {
    id: 'roll-1',
    name: 'Golden King Salmon',
    category: 'rolls',
    price: 950,
    description: 'Torched salmon belly with truffle mayo and gold leaf. A masterpiece of texture and flavor, combining traditional techniques with opulent ingredients.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAirXGPTB4pcJvbafNJayH0_9-H8s_K1zlb84XaR-WvV_ijb_RhEZnqa7bXBURzfYNTe7-f2HzqjZDX4b3mly0qHoRTCRxU4679qBjp9r9uEndWKjMUaDBE8lqgh022PmWkmVJi_wDeLsVYWziKZd4yG76pfBylQTp18DKu6FGLJw9hMELUJh6qL-XF_GnS-R-a6tX53bI2yaVEt4a_OA828_8doLs0Puc6xD8HkSEGhLPlhp0haRYbT_LnoKoBf1a0rF8LvQW6FRQ',
    isChefChoice: true,
    isPremium: true
  },
  {
    id: 'roll-2',
    name: 'Black Dragon Roll',
    category: 'rolls',
    price: 850,
    description: 'Crispy shrimp tempura topped with premium savory unagi and seasoned avocado.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9nNfqlHRFIm3M3lrRqyLtNlN5y5Yp2zYQBgQyFV4VRIOaEmjAftdERrQcic-1v8_bii69KmDGHmR_icpQTl2lQXt6at15V_bKI5KXvn7_1lloP-x_Dkgwcan_nSGmMHVgWatQhwFujI4Ra_DHrMCnTbH13-4K4zjPHycPgnOCvLc-ln1AkJYC-yJdl2UXQR0tekv-7VGvFIbw-oZd8EKph1fJh8nmuYU8004rcdgVtgCZmwjw3SiDsAYoqMbl0Crd2t08zWo3VlA',
    isHot: true
  },
  {
    id: 'roll-3',
    name: 'Red Velvet Spicy Tuna',
    category: 'rolls',
    price: 720,
    description: 'Premium red maguro tuna minced with signature spicy sriracha sauce and crunchy tobiko.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClM2p9P7n6m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7m8v7'
  },
  {
    id: 'roll-4',
    name: 'Truffle Hamachi Roll',
    category: 'rolls',
    price: 880,
    description: 'Fresh yellowtail sliced thin with chopped green scallions and subtle black truffle carpaccio oil.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4svohRmQlCscJZJSCubMS-D_-xFS_YFYffR7koLPUlnArRk-uPPW3saZNHNAlOJxLGLUvU9rMk5UCLieBBb9niHxZIRr6Ev7gYjVt0grQjoYx3x5U8hQRnrgE2BJxu23sD4rngP2TRpR_h4yKj0IY9UHLgmjL1bXef33rX2iFvMFG1rk5YST2xw_YuGJMLC4i9ArN5yH-jMc-8n-AqvKOfXCxlR3sKmog4w6-aq55ZLZkBOXg6EgweAHZxs3p6Cr69uTyy7TlqRY'
  },
  {
    id: 'roll-5',
    name: 'Jumbo Spider Roll',
    category: 'rolls',
    price: 650,
    description: 'Golden-fried soft shell crab, loaded with avocado, fresh cucumber, and spicy masago.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCO-Lop1tOHrcpUTA7b7SGEO6jmP-yXdOy0XC7ZCFdnK3rBkd1vajYFHfvmZieVC9lzV1I9ZVZ79SeuWiG3BFmbuX5K9MCdw9vt8AnXe7ixE59EGgAZ_lOyWdLbT8XRVbHwG83H6oXaKCBThW07vqU55rQidrbM8ajjei4nOXYl7oSKehScMuXj4RoUma2AXX3M4bF6Qpmi1qc0c0LVP8qj_nX-A0WWQu1a6zWxWNCd5xcnBGJF8vT7AwKR3cEogbeCKZHEfKLtIgo'
  },
  {
    id: 'roll-6',
    name: 'Volcano Scallop Roll',
    category: 'rolls',
    price: 780,
    description: 'Baked giant sea scallops tossed in creamy spicy master sauce, layered over a California base.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBS5e3dn9UTfubEF-XgxiIQLhrKzt4hRUEpWPzGkr2BGy79giBCcyOCIkw811skE14rqccApQ7ItTIzPACVXFxt53c0AzM_KnweQaUhcV96_t3Z500TcDRggTuXABTE3HZ5a6VCZqXs8-zfL2A7ft1Eq-CHQOQnwP8EUV3VH9mhqK8Up2WV9rsnGAWFrVi5SaeYu_YMKnq9l26p1KxtxjUWDnC1U3WPYp5rx2Zu9rNZ99UoxeA-s6L41aGowAyTsqqeIf98xlL33tw'
  },

  // --- NIGIRI & SASHIMI ---
  {
    id: 'nigiri-1',
    name: "Chef's Selection (9pcs)",
    category: 'nigiri',
    price: 1850,
    description: "Assorted premium sashimi raw cuts curated personally by our Master Chef. Featuring the finest catches of the day directly flown from Toyosu Market, Tokyo. A pure expression of Japanese seasonal excellence.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvlngEKF4vZSzBAtDTAuujXuO-BxTWj665OvQQ5T-aloqb5_T1Kmz_KyBEqvNbis8vyss_lXfiST2uv9Yi87jt7TV-YxQ4UKVDGVB-vhz8AYyPONXaKcuS4-_yBRrObEHNoaC-wNlFxLSqfYMRl-QyByaCjr0n6PppMq1rOrHJDmP3Xjg-1kVrD7uXcQpt6OFQWLYM7fRkA2365Bed-pMkXL4rfuQiEpSanLufe-3nKmCxU8tR4uL3E-CcAr-xISP_AyJ7wzqc7Nw',
    isChefChoice: true,
    isPremium: true
  },
  {
    id: 'nigiri-2',
    name: 'Otoro Nigiri (2pcs)',
    category: 'nigiri',
    price: 900,
    description: 'Ultra-luxurious fatty bluefin tuna belly slices served with fresh hand-ground real wasabi.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcWbJ2T2UCCls3N3Sr0HLfHRW4L5cfgm3P-z5BuFifs15SWMhGfIG6hawKiFjOGkF2U3fqBRuFrXZHnqYmsLvLV3jJqpK95GhUQrsmfxz2jtTRjvehehfi7gwZk4EmQHFLTVzJRdxspSCvI81dymkW03aMNb1_ChcVRdPAF7PfoJh2m8E7NWZigR3gqSPVOOtA0nleJJRJITrMRO9m9fDyS9uGm5eI573gYCCgw3ctNUzK82i4Py2qqoCIxsQqJb5bCRBOo-O3xUY'
  },
  {
    id: 'nigiri-3',
    name: 'Hokkaido Uni (2pcs)',
    category: 'nigiri',
    price: 1200,
    description: 'Gold-standard buttery sea urchin roe sourced directly from the cold pristine Hokkaido coast.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6E7_W-4TTee63A5al4At569RxvirSKcrNKx6ygCCn2rl4E2NCNGccYcuXU1eiUI0u6RnrTHMXdRlyxIE4f2BbrpI-Uwu818D3o4whUGZlityAXnosw22PggJNor9NADBihARfJMnwCE6FmNZK4K-xZKhM3ivr-fTnuU7HnQJBNjOIrYBfQztdTbQUlk51k60JNqBzgQ-2zjAwQYyDl5j5xP83Mk4EYBFSn2U969O3ZGIcQcigPSp0JjKzEqFvWMFP8k1B9uDeMW0'
  },
  {
    id: 'nigiri-4',
    name: 'Hamachi Nigiri (2pcs)',
    category: 'nigiri',
    price: 450,
    description: 'Crisp, premium quality yellowtails finished with a light touch of dynamic house ponzu sauce and chili.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCj-HfATNJbkdHqWw-vtkQGOp8znGWBQe4qpwDld4r_tG4SJvlHXwtemytXGHx-8E5MEj-tiWcmuWs_fO8-HmgexxLVZGqpBPNF_Nfu98yfl026HhxGD2ZgDEQCpQ4ZRh_p9cySb0xn3Xas8PdY5kgUPucc5GDeKb8F1dHeiAGxWPcVYUqdIplScIhSID7oQs6XTCPuhD0huMhDjiyxfn2E56BDt7NZPJTEa2dIFG5XmjZ50qD38CcdKYVJXZDh7C_f0om0EYsHmTc'
  },
  {
    id: 'nigiri-5',
    name: 'Botan Ebi Sashimi',
    category: 'nigiri',
    price: 580,
    description: 'Juicy, naturally sweet giant botan shrimp served on ice with crisp deep-fried shrimp head.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhHaE1in43B87TwE5NGM27CeD_pP3K8HuDf6uhTfoHsYosGvm6w8v61E9h6tc-h3Hnq74_S5bPT0wkWNDnDZ28WUeQPZSogOpU24ejYay4HWMjuJe861fWMFI3dWgSsnBfRNj_oOqbh8AaDH--JaQoDFjI7ooivC7ksSG0JZ7KYVdCKiTUUcgmi4p1vvMkmWW_yEjpr2mYTW3ZSW1VSa0VnVMgxxs1Ao-g_yRwM8jEYg0MjdJMAyMpKZIc6rcqzBGW_W164mOrxOY'
  },
  {
    id: 'nigiri-6',
    name: 'Seared A5 Wagyu (2pcs)',
    category: 'nigiri',
    price: 850,
    description: 'Exquisite aburi flame-kissed Kagoshima wagyu beef slices finished with rare black truffle salt.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDr5UKu9lpohoySqQ_7RnwzToAV-T20hsLssvf0o8EdnNjOC1qbPesZidbP9p1J1iD6j6DKFHTf9fe3uwdWMw_nFJlB6R-MoA_OzWLNhsfSX4-BcmSeYZyam7XkKzEMS1CZgDiNVW6VhbEcEoEy42XENmZgtsBxmVczKKl975qmkefanhwYTYDQWTnCxcISi1TSDbmjKGs3oFa6lWHHPwR9JCuD2tStFz-UOaZx9kHKE9nGj6QR0A1iaUrwn85Q93CKGFEixnF2HX8'
  },

  // --- HOT PLATES ---
  {
    id: 'hot-1',
    name: 'A5 Kagoshima Striploin',
    category: 'hot',
    price: 3800,
    description: '150g of the highest pristine marbling grade Japanese wagyu steak, seared over white binchotan coals and dressed with roasted garlic chips.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUwRynvqMMfqR4EExlvYhL2OJC2prmIPlYrnGuVVUC3Ugpyhqy4IUBcml4mU2gf8xXmxo9ROpQpNX0ofblvUMXoP4iHszKoFCbVq1fk3hIsEXijzgxflEIFGt5cS6oiSCo6Zz54T3A7qEQzO4PywR-oX92xg-y8Q0todtVYlAIntR14nxaAd-Xm1Ta4JtScL9hwkRjT6Wpi6NYr0lxL4Hv3nVaRA7OVBLEq6XCtUPMsIGCSGYTtGSglZl_2Q1qU9ug1UY10VLNXu4',
    isChefChoice: true,
    isPremium: true
  },
  {
    id: 'hot-2',
    name: 'Saikyo Miso Black Cod',
    category: 'hot',
    price: 1150,
    description: 'Premium black cod cured in sweet Saikyo sake lees and miso for 72 hours, slowly grilled over charcoal.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADJq8F0skdmzL4cOXSIW8tovJEGLpFyoiMyNNViNcCJqxXa82SX_WChEp_yLoSW7WqzvSX-zKfTQygluJDl6A2tc6kje6mXOgXQRqam2PVpEiUp6SWdtJfPEUD3koKRIR-WTCd4EulqKuyxYmNg3Zt1z8AErktzDiHMhqjvksvbWCofuXfJMCeQ2QSt4x9CxlD7yZ4FC9dmJs1LxfNt_4_DSlCYn0uMX78njyq2Y8eNnKjUz-O7YmTHQoJdi7KsV4Q3A7p6tH3E_4'
  },
  {
    id: 'hot-3',
    name: 'Ebi Tempura Moriawase',
    category: 'hot',
    price: 550,
    description: 'Golden-shredded crunchy deep fried colossal tiger prawns paired with premium seasonal garden vegetables.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyQumOjfUGcGw2KGE8WqFF4MNOKYXRHcWSw7-rqd3WU4umVWuRiHDY6hQXOEN76TElWoXLPyRbH4zqxmQYsv7Orsk62NgBElL4VsSgTcUfGBGwl88WVN8jGX9O45r9idxmqNzjFJLkxobUP5O3pH0iurNKAn92sHRNxvKtFr4R6Mg9eYcXxz5XRJSQDxbqmrQS1c9F2SKpnt0lVm9dxZdLExE91ovcyT16aiIeQSsy8fZHUAR0-UMMOH8cqxS7Ls0EJaLQLvfbaYw'
  },
  {
    id: 'hot-4',
    name: 'Robata Tako',
    category: 'hot',
    price: 680,
    description: 'Soft simmered giant octopus tentacle charred over robata grill with tangy yuzu kosho and herb emulsion.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdU1Y4CH7wloJxcYHq3a9SL5fSiL8V7uEXOpvDQxTytIqpQUTZCKbPOL3J6gs3OQa1ufF_lhIjBh4bNA0rrmJMS5-Wjsm5m2kiSBjcvYOX8fP6fH_i_dZOg8HCfGcDj_Nv4tEUbRL42ewPFTCocT6XJ1-mA9rATzbdG9ugztAXM4zIAWrv0sEWnXfMbLgtnjEGmiplXYv5Ypq15gQ-ApAejytmDliWv72qIKTgV6usLwRp-66JBQ39xOCvPRqXky5yaE4MbNpjnmk'
  },
  {
    id: 'hot-5',
    name: 'Miso-Butter Lobster',
    category: 'hot',
    price: 1850,
    description: 'Grilled whole Canadian lobster drenched in velvety rich white miso butter layout with microgreen garnish.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYaic5Y4EG0ZRr2L3JcazeWk5ZtyVxSlpLpcmgutsCRVvH7xekIkMny93_Bm7y1bj5rNvUSyVBTY69sBP0MFUGSJP4EzSOM3tJDMf3NlAC2_JznHGxjV9CBw-ub7VdNrrbbKzwlzA5ENX--XbeK-d-shlOKNz4yBHvWiS7WuNx1YL8zDPqgv1o7RIiULaDpg8Vv9msXmgQ9bk2OL2wQDZX14RWeGP9-qyQWT7Y_hqYXaBw2haEz8nr0H2f54P4srb28u5BAT23OlY'
  },

  // --- DESSERTS ---
  {
    id: 'dessert-1',
    name: 'Matcha Lava Fondant',
    category: 'desserts',
    price: 320,
    description: 'Warm ceremonial grade molten green tea cake with a rich liquid heart, balanced by cold Madagascar vanilla bean ice cream.',
    image: 'https://images.unsplash.com/photo-1536680465769-2365207b035e?auto=format&fit=crop&q=80&w=600',
    isChefChoice: true
  },
  {
    id: 'dessert-2',
    name: 'Yuzu Panna Cotta',
    category: 'desserts',
    price: 280,
    description: 'Creamy gourmet cooked cream with a bright Sicilian-yuzu jelly top cover and candied lemon peel scraps.',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600'
  }
];

export const LOCATIONS: Location[] = [
  {
    id: 'loc-1',
    name: 'Downtown',
    type: 'Flagship',
    address: '128 Sakura Street, Downtown District',
    city: 'Vancouver, BC V6B 2W2',
    hours: [
      'Mon - Thu: 11:30 AM - 10:00 PM',
      'Fri - Sun: 11:30 AM - 11:30 PM'
    ],
    phone: '+1 (604) 555-1287',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY4PTOZE5MB287H_AlgZzqbM20mk5DI75GVTh2-uN7i8sKN9m_sShKIggMBYuVVnMV8zNQM60rMv0435k23CtJVP_HSt-pV3mx84B1Zt69u4y0FqR_Hg4JR2_nKIAKhQN-fnuP5gMgUGv6JeMkzT7a5mUvytemxoiqWP7cU7j9KtO4Z-HwMcjBHB5FBucppc9y5MgnXVl_IlpJDZUj5VAEyPQLvnQsfzd-SIEZczLDGH_r-YTtJVc7jSTnOaoTtdsul_wSYYJJX10',
    alt: 'A sophisticated, dark-themed high-end Japanese restaurant interior with dramatic accent lighting, wood textures, minimalist seating.'
  },
  {
    id: 'loc-2',
    name: 'Westside',
    type: 'Lounge',
    address: '4024 Maple Crescent',
    city: 'Vancouver, BC V6J 3K4',
    hours: [
      'Tue - Sun: 4:00 PM - 11:00 PM',
      'Closed Mondays'
    ],
    phone: '+1 (604) 555-8932',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKXmNmB74spWPb_Py_dLojDq7qbPBF6arDM_W1AiE1ykOXTCvvT1yVd3llX7C8XBrYlOzDOCup4RP2fQ-K-bYWPILJNeYVsWh-x31J-kU-rgm2WJSpMg6RW8AicO62kpbqCpeTvU0m6PyeXG-0W-jue3HUUfEZpC2mJDt1cnuyYqkkSdC-IAublv1_dOF4IC3C9KjOID67LKWTAJizC-gNotP48uHRCpBARYCsnwWii_xw1FbruTM3ZRpPz8xnJD2UNSXADtfLFX0',
    alt: 'An intimate sushi bar setting with dark stone countertops, warm pendant lighting overhead, and a backdrop of beautifully arranged high-end sake bottles.'
  }
];
