import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()
const JWT_SECRET = 'infs2012-secret-key'

app.use(cors())
app.use(express.json())

// Middleware: verifies the JWT from the Authorization header.
// Sets req.user = { id } so route handlers know who is logged in.
function authenticate(req, res, next) {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  try {
    req.user = jwt.verify(auth.slice(7), JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

// ── Auth routes ───────────────────────────────────────────────────────────────

// Stub: checks against seeded credentials so the error path works
// TODO Task 1: replace this with real bcrypt + JWT logic
function signToken(user) {
  return jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' })
}

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }
    const user = await prisma.user.findUnique({ where: { email } })
    const valid = user && (await bcrypt.compare(password, user.passwordHash))
    if (!valid) return res.status(401).json({ error: 'Invalid email or password' })

    res.json({
      token: signToken(user),
      user: { id: user.id, name: user.name, email: user.email },
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Server error' })
  }
})

// Stub: creates no user but returns the expected shape
// TODO Task 2: replace this with real bcrypt + Prisma logic
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' })
    }
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' })
    }
    const passwordHash = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({ data: { name, email, passwordHash } })
    res.status(201).json({
      token: signToken(user),
      user: { id: user.id, name: user.name, email: user.email },
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Server error' })
  }
})


app.get('/api/reviews', async (req, res) => {
  const reviews = await prisma.review.findMany({ orderBy: { createdAt: 'desc' } })
  res.json(reviews)
})

// Stub: returns success without saving anything
// TODO Task 3: replace this with prisma.review.create
app.post('/api/reviews', async (req, res) => {
  try {
    const { productTitle, reviewText, } = req.body
    const rating = Number(req.body.rating)
    if (!productTitle || !reviewText) {
      return res.status(400).json({ error: 'Product title and review text are required' })
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be an integer between 1 and 5' })
    }
    const review = await prisma.review.create({
      data: { productTitle, reviewText, rating, userId: req.user.id },
    })
    res.status(201).json(review)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Server error' })
  }
})
   

// GET /api/reviews/:id — returns a single review by ID
app.get('/api/reviews/:id', authenticate, async (req, res) => {
  const review = await prisma.review.findUnique({
    where: { id: parseInt(req.params.id) },
  })
  if (!review) return res.status(404).json({ error: 'Not found' })
  if (review.userId !== req.user.id) {
    return res.status(403).json({ error: 'Forbidden' })
  }
  res.json(review)
})

app.listen(3001, () => console.log('Server running on http://localhost:3001'))
