const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");
//@desc Get all contacts
//@route GET /api/contacts
//@access public
const getContacts = asyncHandler(async (req,res) => {
    const contacts = await Contact.find({ user_id: req.user.id });
    res.status(200).json(contacts);
});

//@desc Get a contact
//@route GET /api/contacts/:id
//@access public
const getContact = asyncHandler(async (req,res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact) {
        res.status(404);
        throw new Error("Contact not Found")
    }
    res.status(200).json(contact);
});

//@desc Create contact
//@route POST /api/contacts
//@access private
const createContact = asyncHandler(async (req,res) => {
    console.log("The request body is :", req.body);
    const {name, email, phone } = req.body;
    const user_id = req.user.id;
    if(!name || !email || !phone) {
        res.status(400);
        throw new Error("All fields are mandatory !");
    }
    const contact = await Contact.create({
        user_id,
        name,
        email,
        phone,
    });

    res.status(201).json(contact);
});

//@desc Update contact
//@route PUT /api/contacts/:id
//@access private
const updateContact = asyncHandler(async (req,res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact) {
        res.status(404);
        throw new Error("Contact ID not Found")
    }

    if(contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("Unauthorized access, user dont have permission to update other user contacts.");
    }

    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.status(200).json(updatedContact);
});

//@desc Delete contact
//@route DELETE /api/contacts/:id
//@access private
const deleteContact = asyncHandler(async (req,res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact) {
        res.status(404);
        throw new Error("Contact ID not Found")
    }
    if(contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("Unauthorized access, user dont have permission to update other user contacts.");
    }

    await Contact.findByIdAndDelete(req.params.id);

    res.status(200).json(contact);
});


module.exports = {
    getContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact
};
