const booksRepository = require('../repositories/books.repository');
async function addBook(data){
    if(data.isbn){
        const existing = await booksRepository.findByIsbn(data.isbn);

        if(existing){
            const err = new Error('A book with this ISBN exists');
            err.status = 409;
            throw err;
        }
    }
    return booksRepository.create(data);
}
module.exports = {addBook};