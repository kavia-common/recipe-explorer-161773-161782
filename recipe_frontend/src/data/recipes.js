const recipes = [
  {
    id: 'r1',
    name: 'Lemon Herb Roast Chicken',
    cover: 'https://images.unsplash.com/photo-1615937691194-97dbd3f30c5c?q=80&w=1200&auto=format&fit=crop',
    time: 60,
    servings: 4,
    difficulty: 'Medium',
    ingredients: [
      { name: 'Whole chicken', amount: '1.5 kg' },
      { name: 'Lemon', amount: '1, zested and juiced' },
      { name: 'Garlic cloves', amount: '4, minced' },
      { name: 'Fresh rosemary', amount: '2 tbsp, chopped' },
      { name: 'Olive oil', amount: '2 tbsp' },
      { name: 'Salt & pepper', amount: 'to taste' }
    ],
    steps: [
      'Preheat oven to 200°C (390°F).',
      'Mix lemon juice, zest, garlic, rosemary, olive oil, salt, and pepper.',
      'Rub mixture under and over the chicken skin.',
      'Roast for 50–60 minutes until juices run clear.',
      'Rest 10 minutes before carving. Serve with roasted veggies.'
    ]
  },
  {
    id: 'r2',
    name: 'Creamy Mushroom Pasta',
    cover: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2a389?q=80&w=1200&auto=format&fit=crop',
    time: 30,
    servings: 2,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Pasta (fettuccine)', amount: '200 g' },
      { name: 'Mushrooms', amount: '250 g, sliced' },
      { name: 'Garlic', amount: '2 cloves, minced' },
      { name: 'Cream', amount: '200 ml' },
      { name: 'Parmesan', amount: '50 g, grated' },
      { name: 'Butter', amount: '1 tbsp' },
      { name: 'Parsley', amount: '1 tbsp, chopped' }
    ],
    steps: [
      'Cook pasta in salted boiling water until al dente.',
      'Sauté mushrooms in butter until golden; add garlic briefly.',
      'Stir in cream and simmer 2–3 minutes.',
      'Toss in pasta and parmesan, loosen with pasta water as needed.',
      'Finish with parsley, season, and serve.'
    ]
  },
  {
    id: 'r3',
    name: 'Vibrant Quinoa Salad',
    cover: 'https://images.unsplash.com/photo-1543352634-8730c6900f2a?q=80&w=1200&auto=format&fit=crop',
    time: 20,
    servings: 3,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Quinoa', amount: '1 cup, cooked' },
      { name: 'Cherry tomatoes', amount: '1 cup, halved' },
      { name: 'Cucumber', amount: '1, diced' },
      { name: 'Red onion', amount: '1/4, finely chopped' },
      { name: 'Feta', amount: '100 g, crumbled' },
      { name: 'Olives', amount: '1/3 cup, sliced' },
      { name: 'Olive oil & lemon', amount: 'to taste' }
    ],
    steps: [
      'Fluff cooked quinoa and let cool slightly.',
      'Combine vegetables, olives, and feta in a bowl.',
      'Dress with olive oil, lemon, salt, and pepper.',
      'Toss with quinoa. Serve chilled or at room temperature.'
    ]
  },
  {
    id: 'r4',
    name: 'Spicy Shrimp Tacos',
    cover: 'https://images.unsplash.com/photo-1601050690597-9fd089126c97?q=80&w=1200&auto=format&fit=crop',
    time: 25,
    servings: 3,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Shrimp', amount: '400 g, peeled' },
      { name: 'Tortillas', amount: '8 small' },
      { name: 'Cabbage', amount: '2 cups, shredded' },
      { name: 'Lime', amount: '1, juiced' },
      { name: 'Chili powder', amount: '1 tsp' },
      { name: 'Cumin', amount: '1/2 tsp' },
      { name: 'Yogurt or sour cream', amount: '1/3 cup' }
    ],
    steps: [
      'Toss shrimp with chili, cumin, salt, and a bit of oil.',
      'Sear shrimp 1–2 minutes per side until opaque.',
      'Mix cabbage with lime and a pinch of salt.',
      'Warm tortillas, assemble with cabbage, shrimp, and sauce.',
      'Serve with extra lime wedges.'
    ]
  },
  {
    id: 'r5',
    name: 'Classic Avocado Toast',
    cover: 'https://images.unsplash.com/photo-1546484959-f9a53db89a8e?q=80&w=1200&auto=format&fit=crop',
    time: 10,
    servings: 1,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Bread slices', amount: '2, toasted' },
      { name: 'Avocado', amount: '1, ripe' },
      { name: 'Lemon', amount: '1/2, juiced' },
      { name: 'Chili flakes', amount: 'to taste' },
      { name: 'Salt & pepper', amount: 'to taste' }
    ],
    steps: [
      'Mash avocado with lemon, salt, and pepper.',
      'Spread over warm toast, sprinkle chili flakes.',
      'Optional: top with poached egg.'
    ]
  },
  {
    id: 'r6',
    name: 'Orange Glazed Salmon',
    cover: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?q=80&w=1200&auto=format&fit=crop',
    time: 20,
    servings: 2,
    difficulty: 'Medium',
    ingredients: [
      { name: 'Salmon fillets', amount: '2' },
      { name: 'Orange juice', amount: '1/2 cup' },
      { name: 'Soy sauce', amount: '1 tbsp' },
      { name: 'Honey', amount: '1 tbsp' },
      { name: 'Garlic', amount: '1 clove, minced' }
    ],
    steps: [
      'Whisk orange juice, soy, honey, and garlic.',
      'Sear salmon skin-side down, flip, pour glaze, reduce.',
      'Cook until just done and glossy. Serve with rice.'
    ]
  }
];

export default recipes;
