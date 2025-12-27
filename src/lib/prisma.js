// Mock Prisma Client for development due to environment issues
// Using global variable to persist data across hot reloads if possible, 
// though "global" clears on full reload.

const globalForPrisma = globalThis;

if (!globalForPrisma.mockData) {
  globalForPrisma.mockData = {
    users: [
      { id: "1", name: "Sankalp Bhat", email: "test@example.com", image: null },
    ],
    posts: [
      {
        id: "1",
        caption: "Welcome to Desigram!",
        imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=60",
        authorId: "1",
        author: { id: "1", name: "Sankalp Bhat", image: null },
        createdAt: new Date().toISOString(),
        likes: [],
        comments: []
      }
    ],
  };
}

const mockPrisma = {
  user: {
    findUnique: async ({ where }) => {
      return globalForPrisma.mockData.users.find(u => u.email === where.email) || null;
    },
    create: async ({ data }) => {
      const newUser = { id: Math.random().toString(), ...data };
      globalForPrisma.mockData.users.push(newUser);
      return newUser;
    },
  },
  post: {
    findMany: async ({ orderBy } = {}) => {
      // Simple mock sort
      return [...globalForPrisma.mockData.posts].sort((a, b) => {
        if (orderBy?.createdAt === 'desc') {
          return new Date(b.createdAt) - new Date(a.createdAt);
        }
        return 0;
      });
    },
    create: async ({ data }) => {
      // data.author.connect.id -> simplistic handling
      const authorId = data.author?.connect?.id;
      const author = globalForPrisma.mockData.users.find(u => u.id === authorId) || { name: "Unknown" };

      const newPost = {
        id: Math.random().toString(),
        caption: data.caption,
        imageUrl: data.imageUrl,
        authorId: authorId,
        author: author,
        createdAt: new Date().toISOString(),
        likes: [],
        comments: []
      };
      globalForPrisma.mockData.posts.unshift(newPost); // Add to top
      return newPost;
    },
  },
};

export const prisma = mockPrisma;
