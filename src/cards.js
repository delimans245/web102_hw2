// Card set: an array of card pairs, where each pair is an object
// containing a question (front) and its answer (back).
export const cardSet = {
  title: "Computer Science Trivia",
  description:
    "Flip through these cards to test your knowledge of core computer science concepts, data structures, and algorithms.",
  cards: [
    {
      question: "What data structure uses FIFO (First In, First Out) ordering?",
      answer: "A Queue",
    },
    {
      question: "What data structure uses LIFO (Last In, First Out) ordering?",
      answer: "A Stack",
    },
    {
      question:
        "What is the time complexity of binary search on a sorted array?",
      answer: "O(log n)",
    },
    {
      question:
        "What sorting algorithm repeatedly divides the array in half and merges sorted halves?",
      answer: "Merge Sort",
    },
    {
      question: "What does 'CPU' stand for?",
      answer: "Central Processing Unit",
    },
    {
      question:
        "In Big-O notation, what is the complexity of accessing an element in an array by index?",
      answer: "O(1) — constant time",
    },
    {
      question:
        "What kind of tree is a self-balancing binary search tree that guarantees O(log n) operations?",
      answer: "A Red-Black tree (or AVL tree)",
    },
    {
      question: "What protocol is the foundation of data communication on the web?",
      answer: "HTTP (HyperText Transfer Protocol)",
    },
    {
      question:
        "What is the name for a function that calls itself to solve a problem?",
      answer: "Recursion",
    },
    {
      question:
        "How many bits are in a byte?",
      answer: "8 bits",
    },
    {
      question:
        "What graph traversal algorithm uses a queue and explores neighbors level by level?",
      answer: "Breadth-First Search (BFS)",
    },
    {
      question: "What is the base of the binary number system?",
      answer: "Base 2",
    },
  ],
};
