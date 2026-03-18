const express = require('express');
const {createNote, getAllNote, getSingleNote, deleteNote, updateNote} = require('../controllers/noteController');
const Note = require('../models/noteModel');


const router = express.Router();


//get notes
router.get('/', getAllNote);

//get single note
router.get('/:id', getSingleNote);


//post create a new note
router.post('/', createNote);

//delete note
router.delete('/:id',deleteNote);

//update notes
router.patch('/:id', updateNote);


module.exports = router;