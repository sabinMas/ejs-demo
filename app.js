import express from 'express';
const app = express(); 

const PORT = 3002; 

app.set('view engine', 'ejs');

app.get ('/', (req, res) => {
    let user = {
    name : "mason",
    color: "green",
    food: "steak",
    grade: 3.3,
    age: 25,
    hobbies: ['gaming', 'cooking', 'cliff jumping'],
    classes: ['SDEV301', "SDEV305", "ENGL335"]
}
    res.render('home', {user});
});


app.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
})