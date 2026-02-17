const shoes = [
  {
    id: 1,
    title: "Casual Shoes",
    description: "A simple casual shoe for both men and women",
    price: "₦38,000",
    calPrice: 38000,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb",
  },
  {
    id: 2,
    title: "Running Sneakers",
    description: "Sneakers for exercise or fashion",
    price: "₦45,000",
    calPrice: 45000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
  {
    id: 3,
    title: "Stylish Sneaker",
    description: "A unisex fashion shoe",
    price: "₦45,000",
    calPrice: 45000,
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    title: "Sneaker",
    description: "Fashion sneaker",
    price: "₦45,000",
    calPrice: 45000,
    image:
      "https://media.istockphoto.com/id/944051012/vector/advertising-sport-poster-in-trendy-color.jpg?s=1024x1024&w=is&k=20&c=qaTXxVDn33LkOIZHzOutr_zBKPpA6N6qPsfiHrhw38k=",
  },
  {
    id: 5,
    title: "Stylish Shoe",
    description: "A stylish shoe",
    price: "₦45,000",
    calPrice: 45000,
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=398&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    title: "Shoe",
    description: "A stylish shoe",
    price: "₦45,000",
    calPrice: 45000,
    image:
      "https://media.istockphoto.com/id/1396208536/photo/white-female-stylish-sneakers-on-blue-background.jpg?s=1024x1024&w=is&k=20&c=-65GdOSyc2dmizyYa5GISZZSpW73KWgifQMTpeVjgXw=",
  },
];

const electronics = [
  {
    id: 1,
    title: "Wireless Headphone",
    description: "Wireless headphone to enjoy music",
    price: "₦58,000",
    calPrice: 58000,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    title: "MacBook Pro",
    description: "MacBook Pro laptop with large storage",
    price: "₦345,000",
    calPrice: 345000,
    image:
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    title: "Airpods Max",
    description: "Airpods max plus wireless headphone set",
    price: "₦145,000",
    calPrice: 145000,
    image:
      "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?q=80&w=1026&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    title: "Gaming Set",
    description: "Full gaming set for tech guys",
    price: "₦450,000",
    calPrice: 450000,
    image:
      "https://images.unsplash.com/photo-1615655406736-b37c4fabf923?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    title: "MacBook Set",
    description: "A complete MacBook laptop set",
    price: "₦645,000",
    calPrice: 645000,
    image:
      "https://images.unsplash.com/photo-1636115305669-9096bffe87fd?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const accessories = [
  {
    id: 1,
    title: "Jewelry Set",
    description: "A complete jewelry set",
    price: "₦69,000",
    calPrice: 69000,
    image:
      "https://plus.unsplash.com/premium_photo-1681276170683-706111cf496e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    title: "Gold Chains",
    description: "A set of gold chains",
    price: "₦245,000",
    calPrice: 245000,
    image:
      "https://plus.unsplash.com/premium_photo-1709033404514-c3953af680b4?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    title: "Couples Rings",
    description: "A pair of couples ring",
    price: "₦40,000",
    calPrice: 40000,
    image:
      "https://images.unsplash.com/photo-1723802205505-2f88b2227718?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    title: "Sunglasses",
    description: "Wayfarer-styled sunglasses",
    price: "₦35,000",
    calPrice: 35000,
    image:
      "https://images.unsplash.com/photo-1559070081-648fb00b2ed1?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    title: "Leather Bag",
    description: "A stylish leather bag",
    price: "₦105,000",
    calPrice: 105000,
    image:
      "https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    title: "Bracelets",
    description: "Stylish bracelets",
    price: "₦45,000",
    calPrice: 45000,
    image:
      "https://plus.unsplash.com/premium_photo-1681276170281-cf50a487a1b7?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7,
    title: "Necklace",
    description: "Stylish necklace",
    price: "₦45,000",
    calPrice: 45000,
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 8,
    title: "Earrings",
    description: "Stylish earrings",
    price: "₦10,000",
    calPrice: 10000,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export { accessories, electronics, shoes };
