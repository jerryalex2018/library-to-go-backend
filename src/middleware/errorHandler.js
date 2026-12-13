function errorHandler(err,req, res, next){
  if (err.type === 'entity.parse.failed'){
    return res.status(400).json({error: {message:'Request body must be valid JSON'}});
  }

  const status =err.status || 500;
  if(status ===5000) {
    console.error(err);
    return res.status(500).json({error:{message: 'something went wrong'}});
  }

  res.status(status).json({error: {message: err.message}})
}

module.exports = errorHandler;