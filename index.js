import express from "express"
import bodyParser from "body-parser"
import axios from "axios"

const app = express()
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static("public"))

const api = "https://www.themealdb.com/api/json/v1/1";

app.get("/", (req, res) => {
    res.render("index.ejs")
})

app.get("/random", async (req, res) => {
    try {
        console.log(api + "/random.php")
        const result = await axios.get(api + "/random.php")
        const response = result.data
        res.render("index.ejs", {
            label: response.meals[0].strMeal,
            image: response.meals[0].strMealThumb
        })
    } catch (error) {
        res.status(404).send(error.message);
    }

})

app.get("/mainingredient", async (req, res) => {
    try {
        var ingredient = req.query.ingredient
        const result = await axios.get(api + `/filter.php?i=${ingredient}`)
        const response = result.data
        const index = Math.floor(Math.random() * response.meals.length)
        res.render("index.ejs", {
            label: response.meals[index].strMeal,
            image: response.meals[index].strMealThumb
        })
    } catch (error) {
        res.render("index.ejs", {
            message: "Not Found",
        })
    }

})

app.get("/category", async (req, res) => {
    try {
        var category = req.query.category
        console.log(api + `/filter.php?c=${category}`)
        const result = await axios.get(api + `/filter.php?c=${category}`)
        const response = result.data
        const index = Math.floor(Math.random() * response.meals.length)
        res.render("index.ejs", {
            label: response.meals[index].strMeal,
            image: response.meals[index].strMealThumb
        })
    } catch (error) {
        res.render("index.ejs", {
            message: "Not Found",
        })
    }

})

app.get("/cuisine", async (req, res) => {
    try {
        var cuisine = req.query.cuisine
        console.log(api + `/filter.php?i=${cuisine}`)
        const result = await axios.get(api + `/filter.php?a=${cuisine}`)
        const response = result.data
        const index = Math.floor(Math.random() * response.meals.length)
        res.render("index.ejs", {
            label: response.meals[index].strMeal,
            image: response.meals[index].strMealThumb
        })
    } catch (error) {
        res.render("index.ejs", {
            message: "Not Found",
        })
    }

})

app.listen(3000, () => {
    console.log(`Server is running on port ${port}`);
});

