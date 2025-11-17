const express = require("express");

const router = express.Router();


//locals books array
let books = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    year: 1925,
    genre: "Classic",
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    year: 1960,
    genre: "Classic",
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    year: 1949,
    genre: "Dystopian",
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    genre: "Romance",
  },
  {
    id: 5,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    year: 1951,
    genre: "Classic",
  },
  {
    id: 6,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    year: 1937,
    genre: "Fantasy",
  },
  {
    id: 7,
    title: "Fahrenheit 451",
    author: "Ray Bradbury",
    year: 1953,
    genre: "Dystopian",
  },
  {
    id: 8,
    title: "Moby-Dick",
    author: "Herman Melville",
    year: 1851,
    genre: "Adventure",
  },
  {
    id: 9,
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    year: 1847,
    genre: "Romance",
  },
  {
    id: 10,
    title: "Brave New World",
    author: "Aldous Huxley",
    year: 1932,
    genre: "Dystopian",
  },
  {
    id: 11,
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    year: 1954,
    genre: "Fantasy",
  },
  {
    id: 12,
    title: "Animal Farm",
    author: "George Orwell",
    year: 1945,
    genre: "Political Satire",
  },
  {
    id: 13,
    title: "Wuthering Heights",
    author: "Emily Brontë",
    year: 1847,
    genre: "Romance",
  },
  { id: 14, title: "The Odyssey", author: "Homer", year: -700, genre: "Epic" },
  {
    id: 15,
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    year: 1866,
    genre: "Philosophical",
  },
];



router.get("/", (req, res) => {
  res.status(200).json({
    message:"Data get successfully",
    data:books
  });
});

router.post("/create",(req,res)=>{

  const {title,author ,year,genre}= req.body;
  // const newBook = {id:books.length+1 , title:title, author:author,year:year,genre:genre};
    const newBook = { id: books.length + 1, ...req.body };

  books.push(newBook);

res.status(201).json({
  message:"Books added successfully",
  data:books
})
})

router.put('/:id',(req,res)=>{
 const {id}= req.params;
const findBookIndex = books.findIndex(book => book.id === parseInt(id));

if(findBookIndex !== -1){
  books[findBookIndex]= {...books[findBookIndex],...req.body};
  res.status(200).json(books[findBookIndex])
}else res.status(404).json({message:"Book not found"})

})

module.exports = router;
