import { Router } from 'express'
import Contact from '../models/Contact.js'

const router = Router()

// POST /api/contact - create a new lead from the website contact form
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, service, message } = req.body

    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required.' })
    }

    const contact = await Contact.create({ name, phone, email, service, message })
    return res.status(201).json({ success: true, id: contact._id })
  } catch (err) {
    console.error('Error saving contact:', err.message)
    return res.status(500).json({ error: 'Something went wrong. Please try again later.' })
  }
})

// GET /api/contact - list all leads (simple admin use, add auth before production use)
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 })
    return res.json(contacts)
  } catch (err) {
    console.error('Error fetching contacts:', err.message)
    return res.status(500).json({ error: 'Something went wrong.' })
  }
})

export default router
