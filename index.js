const express = require("express");
const app = express();

const cors = require("cors");
const corsOptions = {
    origin:"*",
    credentials:true,
    optionSuccessStatus:100,
};
app.use(cors(corsOptions));

const { initializeDatabase } = require("./db/db.connect");
const Book = require("./models/book.models");
const Address = require("./models/address.models");
const BookOrder = require("./models/bookOrder.models");

app.use(express.json());

initializeDatabase();

// API for adding book order

async function createBookOrderData( newBook ){
    try{
        const book = new BookOrder( newBook );
        const savedBook = await book.save();
        return savedBook;
    }
    catch(error){
        throw error
    }
}

app.post("/bookOrder", async(req, res) => {
    try{
        const book = await createBookOrderData( req.body );

        if(book){
            res.status(202).json({message:"bookOrder added successfully", book: book});
        }else{
            res.status(404).json({error: "bookOrder not found"});
        }
    }
    catch(error){
        res.status(500).json({error: error});
    }
})

// API to get all book order

async function getAllBookOrders(){
    try{
        const allBooks = await BookOrder.find();
        return allBooks;
    }
    catch(error){
        throw error
    }
}

app.get("/bookOrders", async(req, res) => {
    try{
        const allBooks = await getAllBookOrders();

        if(allBooks.length != 0){
            res.json(allBooks);
        }else{
            res.status(404).json({error: "bookOrder not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error getting data", error});
    }
})

// createBookOrderData({
//     title:"ABC",
//     price:100,
//     quantity:10,
//     address:"123, a",
// });

// API for adding Address

async function createAddressData( addressData ){
    try{
        const address = new Address( addressData );
        const savedAddress = await address.save();
        return savedAddress;
    }
    catch(error){
        throw error
    }
}

app.post("/address", async(req, res) => {
    try{
        const address = await createAddressData( req.body );

        if(address){
            res.status(202).json({message:"address added successfully", book: address});
        }else{
            res.status(404).json({error: "Address not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error getting data", error});
    }
})

// API to delete address by Id

async function deleteAddressById( addressId ){
    try{
        const address = await Address.findByIdAndDelete( addressId );
        return address;
    }
    catch(error){
        throw error
    }
}

app.delete("/address/:addressId", async(req, res) => {
    try{
        const address = await deleteAddressById( req.params.addressId );

        if(address){
            res.status(202).json({message:"address deleted successfully", book: address});
        }else{
            res.status(404).json({error: "Address not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error deleting data", error});
    }
})


// API Get all Address


async function getAllAddresses(){
    try{
        const allAddresses = await Address.find();
        return allAddresses;
    }
    catch(error){
        throw error
    }
}

app.get("/address", async(req, res) => {
    try{
        const allAddresses = await getAllAddresses();

        if(allAddresses.length != 0){
            res.json(allAddresses);
        }else{
            res.status(404).json({error: "Address not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error getting data", error});
    }
})




// const bookData = {
//     title:"Two States",
//     price:300,
//     imageUrl:"https://placehold.co/400x400/787878/787878",
//     genre:"romance",
//     rating:4,
//     detailedTitle:"Two States: The book based on the emotional married life of ravindar singh",
//     details:"The Plot: The story follows Krish and Ananya, two MBA students from culturally distinct regions of India who fall deeply in love . Instead of eloping, the couple faces the monumental task of convincing their contrasting families to accept their relationship. It humorously explores the friction, stereotypes, and ultimate bridging of gaps between a North Indian Punjabi family and a South Indian Tamil Brahmin family.The novel highlights that in India, marriage is not just a bond between two individuals, but a complex union between two families.",
//     author:"Ravindar Singh",
//     addedToWishlist:false,
//     addedToCart:false,
//     quantity:0,
// }

// Adding data to dataBase

async function createBookData( bookData ){
    try{
        const book = new Book( bookData );
        const savedBook = await book.save();
        return savedBook;
    }
    catch(error){
        throw error
    }
}

app.post("/books", async(req, res) => {
    try{
        const book = await createBookData( req.body );

        if(book){
            res.status(202).json({message:"Book added successfully", book: book});
        }else{
            res.status(404).json({error: "Book not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error getting data", error});
    }
})

// API Get all Books

async function getAllBooks(){
    try{
        const allBooks = await Book.find();
        return allBooks;
    }
    catch(error){
        throw error
    }
}

app.get("/books", async(req, res) => {
    try{
        const allBooks = await getAllBooks();

        if(allBooks.length != 0){
            res.json(allBooks);
        }else{
            res.status(404).json({error: "Book not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error getting data", error});
    }
})


// API to get book by id

async function getBookById( bookId ){
    try{
        const book = await Book.findById( bookId );
        return book;
    }
    catch(error){
        throw error
    }
}

app.get("/books/:bookId", async(req,res) => {
    try{
        const book = await getBookById( req.params.bookId );

        if(book){
            res.json(book);
        }else{
            res.status(404).json({error: "book not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "Error getting book by id", error});
    }
})

// API to update Book data addedToWishlist

async function updateBookData( bookId, updatedData ){
    try{
        const book = await Book.findByIdAndUpdate( bookId, {addedToWishlist:updatedData}, { new:true } );
        return book;
    }
    catch(error){
        throw error;
    }
}

app.post("/books/update/:bookId", async(req, res) => {
    try{
        const book = await updateBookData( req.params.bookId, req.body.addedToWishlist );

        if(book){
            res.status(202).json({message:"Book updated successfully"});
        }else{
            res.status(404).json({error:"Book not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "error occured while updating data", error:error});
    }
});

// API to update Quantity (handle decrement)

async function updateDecrement( bookId ){
    try{
        const book = await Book.findByIdAndUpdate( bookId, {  $inc: {quantity: -1}}, { new:true } );
        return book;
    }
    catch(error){
        throw error;
    }
}

app.post("/books/updateDecrement/:bookId", async(req, res) => {
    try{
        const book = await updateDecrement( req.params.bookId );

        if(book){
            res.status(202).json({message:"Book updated successfully"});
        }else{
            res.status(404).json({error:"Book not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "error occured while updating data", error:error});
    }
});

// API to update Quantity (handle increment)

async function updateIncrement( bookId ){
    try{
        const book = await Book.findByIdAndUpdate( bookId, {  $inc: {quantity: 1}}, { new:true } );
        return book;
    }
    catch(error){
        throw error;
    }
}

app.post("/books/updateIncrement/:bookId", async(req, res) => {
    try{
        const book = await updateIncrement( req.params.bookId );

        if(book){
            res.status(202).json({message:"Book updated successfully"});
        }else{
            res.status(404).json({error:"Book not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "error occured while updating data", error:error});
    }
});

// API to update Quantity (handle 0)

async function updateQuantityToZero( bookId ){
    try{
        const book = await Book.findByIdAndUpdate( bookId, {quantity: 0}, { new:true } );
        return book;
    }
    catch(error){
        throw error;
    }
}

app.post("/books/updateQuantityToZero/:bookId", async(req, res) => {
    try{
        const book = await updateQuantityToZero( req.params.bookId );

        if(book){
            res.status(202).json({message:"Book updated successfully"});
        }else{
            res.status(404).json({error:"Book not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "error occured while updating data", error:error});
    }
});



const PORT = 3000;
app.listen( PORT, () => {
    console.log(`Server Running on PORT ${ PORT }`)
} );