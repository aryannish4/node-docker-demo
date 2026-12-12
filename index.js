const app=require('./app');
CONST port=process.env.PORT || 3000;

app.listen(PORT,()=>{
  console.log('server running on http://localhost:${PORT}');
});


