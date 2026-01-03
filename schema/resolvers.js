const { GraphQLUpload } = require("graphql-upload");
const { finished } = require("stream/promises");
const path = require("path");
const fs = require("fs");

const User = require("../models/User");
const Post = require("../models/Post");

const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const resolvers = {
  Query: {
    users: async () => await User.find(),
    posts: async () => await Post.find().populate("author").exec(),
  },

  Mutation: {
    createUser: async (_, { name, email }) => {
      const user = new User({ name, email });
      return user.save();
    },
    createPost: async (_, { title, content, authorId }) => {
      const post = new Post({ title, content, author: authorId });
      return post.save().then((p) => p.populate("author"));
    },
    singleUpload: async (_, { file }) => {
      const { createReadStream, filename, mimetype, encoding } = await file;
      const filePath = path.join(uploadDir, filename);

      const stream = createReadStream();
      const out = fs.createWriteStream(filePath);
      stream.pipe(out);
      await finished(out);

      return {
        filename,
        mimetype,
        encoding,
        url: `/uploads/${filename}`,
      };
    },
  },

  User: {
    posts: async (parent) => await Post.find({ author: parent.id }).exec(),
  },

  Post: {
    id: (parent) => parent._id.toString(),
  },

  Upload: GraphQLUpload,
};

module.exports = resolvers;

// const { finished } = require("stream/promises");
// const path = require("path");
// const fs = require("fs");

// const User = require("../models/User");
// const Post = require("../models/Post");

// const resolvers = {
//   Query: {
//     users: async () => await User.find(),
//     posts: async () => await Post.find().populate("author").exec(),
//   },

//   Mutation: {
//     createUser: async (_, { name, email }) => {
//       const user = new User({ name, email });
//       return user.save();
//     },
//     createPost: async (_, { title, content, authorId }) => {
//       const post = new Post({ title, content, author: authorId });
//       return post.save().then((p) => p.populate("author"));
//     },
//     singleUpload: async (_, { file }) => {
//       const { createReadStream, filename, mimetype, encoding } = await file;

//       const stream = createReadStream();
//       const filePath = path.join(__dirname, "uploads", filename);

//       await new Promise((resolve, reject) => {
//         const writeStream = fs.createWriteStream(filePath);
//         stream.pipe(writeStream);
//         writeStream.on("finish", resolve);
//         writeStream.on("error", reject);
//       });

//       return {
//         filename,
//         mimetype,
//         encoding,
//         url: `/uploads/${filename}`,
//       };
//     },
//   },

//   User: {
//     posts: async (parent) => await Post.find({ author: parent.id }).exec(),
//   },

//   Post: {
//     id: (parent) => parent._id.toString(),
//   },

//   Upload: require("graphql-upload").GraphQLUpload,
// };

// module.exports = resolvers;
