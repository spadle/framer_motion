export interface MenuItem {
  name: string;
  description: string;
  price: string;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    title: "Appetizers",
    items: [
      {
        name: "Truffle Burrata",
        description: "Creamy burrata, black truffle shavings, aged balsamic",
        price: "$18",
      },
      {
        name: "Tuna Tartare",
        description: "Sushi-grade ahi, avocado mousse, crispy wontons",
        price: "$22",
      },
      {
        name: "Roasted Beet Salad",
        description: "Golden beets, goat cheese, candied walnuts, citrus vinaigrette",
        price: "$16",
      },
      {
        name: "Lobster Bisque",
        description: "Maine lobster, cognac cream, chive oil",
        price: "$19",
      },
    ],
  },
  {
    title: "Mains",
    items: [
      {
        name: "Wagyu Ribeye",
        description: "A5 Japanese wagyu, truffle jus, roasted marrow",
        price: "$85",
      },
      {
        name: "Pan-Seared Branzino",
        description: "Mediterranean sea bass, lemon caper butter, broccolini",
        price: "$42",
      },
      {
        name: "Duck Confit",
        description: "Slow-braised leg, cherry gastrique, parsnip puree",
        price: "$38",
      },
      {
        name: "Wild Mushroom Risotto",
        description: "Arborio rice, porcini, chanterelle, parmesan foam",
        price: "$32",
      },
      {
        name: "Rack of Lamb",
        description: "Herb-crusted, mint gremolata, pommes dauphine",
        price: "$52",
      },
    ],
  },
  {
    title: "Desserts",
    items: [
      {
        name: "Chocolate Soufflé",
        description: "Valrhona dark chocolate, vanilla crème anglaise",
        price: "$16",
      },
      {
        name: "Crème Brûlée",
        description: "Tahitian vanilla bean, caramelized sugar crust",
        price: "$14",
      },
      {
        name: "Tiramisu",
        description: "Espresso-soaked ladyfingers, mascarpone, cocoa dust",
        price: "$15",
      },
      {
        name: "Seasonal Sorbet Trio",
        description: "Chef's rotating selection, fresh berries",
        price: "$12",
      },
    ],
  },
];
