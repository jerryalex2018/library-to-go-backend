const booksService = require('../services/books.service');
 async function addBook(req, res, next){
    try{
        const book = await booksService.addBook(req.body);
        res.status(201).json({data:book});
    }catch(err){
        next(err);
    }
 }

 module.exports = {addBook};
 