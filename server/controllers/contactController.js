import db from "../config/db.js";

export const createContact = async (req, res) => {
  try {
    const { full_name, email, message } = req.body;

    await db.query(
      `
      INSERT INTO contacts
      (full_name,email,message)
      VALUES(?,?,?)
      `,
      [full_name, email, message]
    );

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};