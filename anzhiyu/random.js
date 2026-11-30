var posts=["posts/2/","posts/1/","posts/4/","posts/3/","posts/6/","posts/5/","posts/0/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };