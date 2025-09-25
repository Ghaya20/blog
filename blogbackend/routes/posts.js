const express = require("express");
const router = express.Router();//if v use app - it creates an instance 
// of an app and when v try to import different routes things can get messy
const Post = require("../models/Post");

router.get("/", async (req, res) => {
  try {
    const post = await Post.find();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      res.status(404).json({ message: "Post not founded" });
    }
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });//some error in getting data 
  }
});

router.post("/create", async (req, res) => {
  const post = new Post({
    title: req.body.title,
    content: req.body.content,
    category: req.body.category,
    author: req.body.author,
    image: req.body.image,
  });
  try {
    const newPost = await post.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ message: err.message }); //data sent has some prob
  }
});

router.put('/update/:id', async(req,res)=>{
    try{
        const post = await Post.findById(req.params.id);
        if(!post){
            res.status(404).json({message: "Not found"});
        }
        post.title = req.body.title || post.title;
        post.content = req.body.content ||  post.content;
        post.category = req.body.category || post.category;
        post.author = req.body.author || post.author;
        post.image = req.body.image || post.image;
        post.updatedAt = Date.now();
        const updatedPost = await post.save();
        res.status(200).json(updatedPost);
    } catch(error){
        res.status(400).json({message: error.message});
    }
})

router.delete("/delete/:id", async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.status(200).json({message: "Deleted successfully"});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
})

module.exports = router;
