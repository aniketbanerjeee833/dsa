// import bcrypt from "bcryptjs";
// import crypto from "crypto";
// import db from "../config/db.js";
// import passport from "../config/passport.js";

// // ── REGISTER ──────────────────────────────────────────────────────────────────
// export const register = async (req, res, next) => {
//   try {
//     const { name, email, username, password } = req.body;

//     if (!name || !email || !username || !password) {
//       return res.status(400).json({ success: false, message: "All fields required" });
//     }

//     // Check duplicate
//     const [existing] = await db.query(
//       `SELECT id FROM users WHERE email = ? OR username = ? LIMIT 1`,
//       [email, username]
//     );
//     if (existing[0]) {
//       return res.status(409).json({ success: false, message: "Email or username already exists" });
//     }

//     const hashed = await bcrypt.hash(password, 12);

//     const [result] = await db.query(
//       `INSERT INTO users (name, email, username, password, provider, created_at)
//        VALUES (?, ?, ?, ?, 'local', NOW())`,
//       [name, email, username, hashed]
//     );

//     const [rows] = await db.query(`SELECT * FROM users WHERE id = ?`, [result.insertId]);
//     const user   = rows[0];

//     // Auto login after register — create session
//     await createSession(user, res);

//     return res.status(201).json({
//       success: true,
//       message: "Registered successfully",
//       user:    safeUser(user),
//     });

//   } catch (err) { next(err); }
// };

// // ── LOGIN (username + password) ───────────────────────────────────────────────
// export const login = (req, res, next) => {
//   passport.authenticate("local", async (err, user, info) => {
//     if (err)    return next(err);
//     if (!user)  return res.status(401).json({ success: false, message: info?.message || "Invalid credentials" });

//     try {
//       await createSession(user, res);
//       return res.status(200).json({
//         success: true,
//         message: "Login successful",
//         user:    safeUser(user),
//       });
//     } catch (err) { next(err); }
//   })(req, res, next);
// };

// // ── GOOGLE CALLBACK ───────────────────────────────────────────────────────────
// // Called by Passport after Google returns the profile
// export const googleCallback = async (req, res, next) => {
//   try {
//     const user = req.user; // set by Passport after GoogleStrategy succeeds
//     await createSession(user, res);
//     // Redirect to frontend dashboard
//     res.redirect(`${process.env.CLIENT_URL}/dashboard`);
//   } catch (err) { next(err); }
// };

// // ── LOGOUT ────────────────────────────────────────────────────────────────────
// export const logout = async (req, res, next) => {
//   try {
//     const sessionId = req.cookies?.session_id;
//     if (sessionId) {
//       await db.query(`DELETE FROM sessions WHERE session_id = ?`, [sessionId]);
//     }
//     res.clearCookie("session_id", { httpOnly: true, sameSite: "Lax", path: "/" });
//     return res.status(200).json({ success: true, message: "Logged out" });
//   } catch (err) { next(err); }
// };

// // ── ME — check current session ────────────────────────────────────────────────
// export const me = async (req, res, next) => {
//   try {
//     const sessionId = req.cookies?.session_id;
//     if (!sessionId) return res.status(200).json({ success: false, user: null });

//     const [rows] = await db.query(
//       `SELECT u.* FROM sessions s
//        JOIN users u ON s.user_id = u.id
//        WHERE s.session_id = ? AND s.expires_at > NOW() LIMIT 1`,
//       [sessionId]
//     );

//     if (!rows[0]) return res.status(200).json({ success: false, user: null });

//     return res.status(200).json({ success: true, user: safeUser(rows[0]) });
//   } catch (err) { next(err); }
// };

// // ── helpers ───────────────────────────────────────────────────────────────────
// const createSession = async (user, res) => {
//   // Clean expired sessions
//   await db.query(`DELETE FROM sessions WHERE user_id = ? AND expires_at <= NOW()`, [user.id]);

//   // Check duplicate active session
//   const [existing] = await db.query(
//     `SELECT id FROM sessions WHERE user_id = ? AND expires_at > NOW() LIMIT 1`,
//     [user.id]
//   );
//   if (existing[0]) {
//     throw { status: 403, message: "Already logged in on another device" };
//   }

//   const sessionId = crypto.randomBytes(32).toString("hex");
//   await db.query(
//     `INSERT INTO sessions (session_id, user_id, created_at, expires_at)
//      VALUES (?, ?, NOW(), DATE_ADD(NOW(), INTERVAL 1 DAY))`,
//     [sessionId, user.id]
//   );

//   res.cookie("session_id", sessionId, {
//     httpOnly: true,
//     secure:   process.env.NODE_ENV === "production",
//     sameSite: "Lax",
//     path:     "/",
//     maxAge:   24 * 60 * 60 * 1000,
//   });
// };

// // Never send password/google_id to frontend
// const safeUser = (u) => ({
//   id:       u.id,
//   name:     u.name,
//   email:    u.email,
//   username: u.username || null,
//   avatar:   u.avatar   || null,
//   provider: u.provider,
//   role:     u.role,
// });