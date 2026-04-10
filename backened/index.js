import express from 'express';
const app = express();

app.get('/api/data', (req, res) => {
  const data = [
    {
      id: 1,
      title: "Laptop",
      description: "High performance laptop",
      price: 80000,
      category: "electronics",
      image: "https://via.placeholder.com/150",
      rating: { rate: 4.5, count: 120 }
    },
    {
      id: 2,
      title: "Smartphone",
      description: "Latest Android phone",
      price: 45000,
      category: "electronics",
      image: "https://via.placeholder.com/150",
      rating: { rate: 4.3, count: 95 }
    },
    {
      id: 3,
      title: "Headphones",
      description: "Noise cancelling headphones",
      price: 3500,
      category: "accessories",
      image: "https://via.placeholder.com/150",
      rating: { rate: 4.1, count: 60 }
    },
    {
      id: 4,
      title: "Smart Watch",
      description: "Fitness tracking watch",
      price: 7000,
      category: "wearables",
      image: "https://via.placeholder.com/150",
      rating: { rate: 4.0, count: 40 }
    },
    {
      id: 5,
      title: "Backpack",
      description: "Waterproof travel bag",
      price: 2500,
      category: "fashion",
      image: "https://via.placeholder.com/150",
      rating: { rate: 4.2, count: 75 }
    }
  ];

  if (req.query.search) {
 
    const datafilter = data.filter(item => item.title.includes(req.query.search));
    res.send(datafilter);
    return;
  }

  setTimeout(() => {
    res.send(data);
  }, 3000);
});


const port = process.env.PORT || 2000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});