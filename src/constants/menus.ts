export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // euros
  image: string;
  popular?: boolean;
}

// Menu items keyed by restaurant id
export const RESTAURANT_MENUS: Record<string, MenuItem[]> = {
  '1': [ // Gys Utrecht – Burgers
    { id: '1-1', name: 'Classic Smash Burger', description: 'Double smashed beef patty, American cheese, pickles, special sauce', price: 13.50, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '1-2', name: 'Crispy Chicken Burger', description: 'Fried chicken breast, coleslaw, sriracha mayo, brioche bun', price: 12.50, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=400' },
    { id: '1-3', name: 'Truffle Fries', description: 'Hand-cut fries, truffle oil, parmesan, fresh herbs', price: 5.50, image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '1-4', name: 'Onion Rings', description: 'Beer-battered onion rings with smoky dipping sauce', price: 4.50, image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=400' },
    { id: '1-5', name: 'Chocolate Milkshake', description: 'Thick Belgian chocolate milkshake', price: 6.00, image: 'https://images.unsplash.com/photo-1572490122747-3e92b2fb9e83?auto=format&fit=crop&q=80&w=400' },
  ],
  '2': [ // Restaurant Lokaal – Dutch
    { id: '2-1', name: 'Stamppot Boerenkool', description: 'Mashed potato with kale, smoked sausage, bacon bits', price: 14.00, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '2-2', name: 'Bitterballen (10 stuks)', description: 'Crispy Dutch snacks with mustard dipping sauce', price: 8.50, image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '2-3', name: 'Dutch Pancakes', description: 'Traditional pannenkoeken with stroop and powdered sugar', price: 10.50, image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&q=80&w=400' },
    { id: '2-4', name: 'Erwtensoep', description: 'Thick split pea soup with smoked sausage, bread', price: 7.50, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400' },
  ],
  '3': [ // Sushi Yama
    { id: '3-1', name: 'Salmon Nigiri (6 pcs)', description: 'Premium Norwegian salmon on seasoned rice', price: 10.50, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '3-2', name: 'California Roll (8 pcs)', description: 'Crab, avocado, cucumber, sesame seeds', price: 11.00, image: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?auto=format&fit=crop&q=80&w=400' },
    { id: '3-3', name: 'Dragon Roll (8 pcs)', description: 'Shrimp tempura inside, avocado on top, eel sauce', price: 14.50, image: 'https://images.unsplash.com/photo-1562802378-063ec186a863?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '3-4', name: 'Edamame', description: 'Steamed salted soybeans', price: 4.50, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400' },
    { id: '3-5', name: 'Miso Soup', description: 'Traditional Japanese miso with tofu and wakame', price: 3.50, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400' },
  ],
  '4': [ // Tanoshii Ramen
    { id: '4-1', name: 'Tonkotsu Ramen', description: 'Rich pork bone broth, chashu pork, soft egg, nori', price: 14.00, image: 'https://images.unsplash.com/photo-1556040220-4096d522378d?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '4-2', name: 'Shoyu Ramen', description: 'Soy-based clear broth, chicken, bamboo shoots, green onion', price: 12.50, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=400' },
    { id: '4-3', name: 'Gyoza (6 pcs)', description: 'Pan-fried pork and cabbage dumplings, ponzu sauce', price: 8.00, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '4-4', name: 'Karaage Chicken', description: 'Japanese fried chicken, yuzu mayo, lemon', price: 10.00, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=400' },
  ],
  '5': [ // De Pizzabakkers
    { id: '5-1', name: 'Margherita', description: 'San Marzano tomato, fior di latte, fresh basil', price: 12.50, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400' },
    { id: '5-2', name: 'Diavola', description: 'Spicy salami, tomato, mozzarella, chili flakes', price: 14.50, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '5-3', name: 'Quattro Stagioni', description: 'Ham, mushrooms, artichoke, olives, mozzarella', price: 15.00, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '5-4', name: 'Tiramisu', description: 'Classic Italian dessert, mascarpone, espresso, cocoa', price: 6.50, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400' },
  ],
  '6': [ // Gallo d'Oro
    { id: '6-1', name: "Quattro Formaggi", description: 'Gorgonzola, mozzarella, parmesan, ricotta on white base', price: 15.50, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '6-2', name: 'Prosciutto e Rucola', description: 'Parma ham, rocket, parmesan shavings, olive oil', price: 16.00, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400' },
    { id: '6-3', name: 'Spaghetti Carbonara', description: 'Guanciale, egg yolk, pecorino, black pepper', price: 14.00, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '6-4', name: 'Bruschetta al Pomodoro', description: 'Toasted bread, cherry tomatoes, garlic, basil', price: 7.00, image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&q=80&w=400' },
  ],
  '7': [ // Taco Shop Utrecht
    { id: '7-1', name: 'Classic Tacos (3x)', description: 'Choice of chicken or beef, salsa, guac, jalapeño', price: 10.50, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '7-2', name: 'Burrito Grande', description: 'Rice, beans, cheese, sour cream, choice of meat', price: 12.50, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '7-3', name: 'Loaded Nachos', description: 'Tortilla chips, melted cheddar, guacamole, pico de gallo', price: 9.00, image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=400' },
    { id: '7-4', name: 'Quesadilla', description: 'Crispy flour tortilla, cheese, peppers, chipotle sauce', price: 9.50, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400' },
  ],
  '8': [ // Green Kitchen
    { id: '8-1', name: 'Buddha Bowl', description: 'Quinoa, roasted veggies, chickpeas, tahini dressing', price: 13.50, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '8-2', name: 'Avocado Toast', description: 'Sourdough, smashed avocado, poached egg, dukkah', price: 10.50, image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '8-3', name: 'Smoothie Bowl', description: 'Acai, banana, granola, fresh berries, coconut flakes', price: 11.00, image: 'https://images.unsplash.com/photo-1490323914169-4b53e3e3f2a9?auto=format&fit=crop&q=80&w=400' },
    { id: '8-4', name: 'Green Detox Juice', description: 'Spinach, cucumber, apple, ginger, lemon', price: 5.50, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400' },
  ],
  '9': [ // Wok to Walk
    { id: '9-1', name: 'Pad Thai', description: 'Rice noodles, chicken, bean sprouts, peanuts, lime', price: 11.50, image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '9-2', name: 'Beef Noodle Wok', description: 'Udon noodles, tender beef, bok choy, oyster sauce', price: 12.50, image: 'https://images.unsplash.com/photo-1617622141573-1e37f03c8a8a?auto=format&fit=crop&q=80&w=400' },
    { id: '9-3', name: 'Vegetable Spring Rolls (4x)', description: 'Crispy rolls filled with glass noodles and veggies', price: 6.50, image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '9-4', name: 'Wonton Soup', description: 'Pork wontons in clear ginger broth, green onion', price: 8.00, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400' },
  ],
  '10': [ // Big Smoke Burger
    { id: '10-1', name: 'Big Smoke Burger', description: 'Triple patty, bacon, cheddar, caramelized onions, BSB sauce', price: 15.00, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '10-2', name: 'BBQ Bacon Ribs', description: 'Slow-cooked pork ribs, smoky BBQ glaze, coleslaw', price: 19.50, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400', popular: true },
    { id: '10-3', name: 'Loaded Fries', description: 'Thick-cut fries, cheese sauce, jalapeños, pulled pork', price: 8.50, image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&q=80&w=400' },
    { id: '10-4', name: 'Onion Rings', description: 'Jumbo battered onion rings, ranch dipping sauce', price: 5.50, image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=400' },
  ],
};
