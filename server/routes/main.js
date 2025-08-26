const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// GET
//route for homepage
router.get("", async (req, res) => {
  try {
    const locals = {
      title: "Nodejs Blog",
      description: "Simple Blog created with NodeJs, Express & MongoDb.",
    };

    let perPage = 5;
    let page = req.query.page || 1;

    const data = await Post.aggregate([{ $sort: { createdAt: -1 } }])
      .skip(perPage * page - perPage)
      .limit(perPage)
      .exec();

    const count = await Post.countDocuments();
    const nextPage = parseInt(page) + 1;
    const hasNextPage = nextPage <= Math.ceil(count / perPage);

    // const data = await Post.find();
    res.render("index", {
      locals,
      data,
      current: page,
      nextPage: hasNextPage ? nextPage : null,
    });
  } catch (error) {
    console.log(error);
  }
});

// GET
// route for Post : id
router.get("/post/:id", async (req, res) => {
  try {
    let slug = req.params.id;

    const data = await Post.findById({ _id: slug });

    const locals = {
      title: data.title,
      description: data.body,
    };

    res.render("post", { locals, data });
  } catch (error) {
    console.log(error);
  }
});

// POST
// route for search

router.post("/search", async (req, res) => {
  try {
    const locals = {
      title: "Search",
      description: "Simple Blog created with NodeJs, Express & MongoDb.",
    };

    let searchTerm = req.body.searchTerm;
    const searchNoSpecialChar = searchTerm.replace(/[^a-zA-Z0-9 ]/g, "");

    const data = await Post.find({
      $or: [
        { title: { $regex: new RegExp(searchNoSpecialChar, "i") } },
        { body: { $regex: new RegExp(searchNoSpecialChar, "i") } },
      ],
    });

    res.render("search", {
      data,
      locals,
    });
  } catch (error) {
    console.log(error);
  }
});

// GET
//route for about page
router.get("/about", (req, res) => {
  const locals = {
    title: "Blog Page",
    description: "Simple Blog created with NodeJs, Express & MongoDb.",
  };
  res.render("about", { locals });
});

// GET
//route for contact page
router.get("/contact", (req, res) => {
  res.render("contact");
});

// function insertPostData (){
//   Post.insertMany([
//     {
//       title: "Buiding a Blog",
//       body: "This is the body text"
//     },
//     {
//       title: "Building ad express server",
//       body: "This is the body text for the second post"
//     },
//     {
//       title: "Building a NodeJs App",
//       body: "This is the body text for the third post"
//     },
//     {
//       title: "Building a MongoDB App",
//       body: "This is the body text for the fourth post"
//     },
//     {
//       title: "Building a Mongoose App",
//       body: "This is the body text for the fifth post"
//     },
//     {
//       title: "Building a Mongoose Schema",
//       body: "This is the body text for the sixth post"
//     },
//     {
//       title: "Building a Mongoose Model",
//       body: "This is the body text for the seventh post"
//     },
//     {
//       title: "Building a Mongoose Connection",
//       body: "This is the body text for the eighth post"
//     },
//     {
//       title: "Building a Mongoose Query",
//       body: "This is the body text for the ninth post"
//     }
//   ])
// }
// insertPostData()

// POST
// route for search

// router.get("", async (req, res) => {
//   const locals = {
//     title: data.title,
//     description: data.body,
//   };

//   try {
//     const data = await this.post.find();

//     res.render("index", { locals, data });
//   } catch (error) {
//     console.log(error);
//   }
// });

module.exports = router;
