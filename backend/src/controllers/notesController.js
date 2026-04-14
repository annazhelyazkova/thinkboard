import Note from "../models/Note.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getAllNotes = asyncHandler(async (req, res) => {
  const notes = (await Note.find()).sort({ createdAt: -1 });
  res.status(200).json(notes);
});

export const getNoteById = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }
  res.status(200).json(note);
});

export const createNote = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  const note = new Note({ title, content });
  const savedNote = await note.save();
  res.status(201).json({ savedNote });
});

export const updateNote = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  const updatedNote = await Note.findByIdAndUpdate(
    req.params.id,
    { title, content },
    { new: true },
  );

  if (!updatedNote) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.status(200).json(updatedNote);
});

export const deleteNote = asyncHandler(async (req, res) => {
  const deletedNote = await Note.findByIdAndDelete(req.params.id);

  if (!deletedNote) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.status(200).json({ message: "Note deleted successfully!" });
});
