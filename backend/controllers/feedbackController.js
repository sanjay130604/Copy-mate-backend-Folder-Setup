// // // // backend/controllers/feedbackController.js
// // // const axios = require("axios");
// // // const Feedback = require("../models/Feedback");
// // // const Copy = require("../models/Copy");

// // // const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://127.0.0.1:8002";

// // // /**
// // //  * Create a feedback entry and optionally call AI service to analyze feedback.
// // //  * POST /api/feedback
// // //  * body: { copyId, projectId, copy_text, feedback_text, scores }
// // //  */
// // // exports.createFeedback = async (req, res) => {
// // //   try {
// // //     const userId = req.user?.id || req.body.userId || "anonymous";
// // //     const { copyId, projectId, copy_text, feedback_text, scores } = req.body;

// // //     if (!copy_text || !feedback_text) {
// // //       return res.status(400).json({ message: "copy_text and feedback_text required" });
// // //     }

// // //     const fb = new Feedback({
// // //       userId,
// // //       copyId: copyId || null,
// // //       projectId: projectId || "",
// // //       copy_text,
// // //       feedback_text,
// // //       scores: scores || {},
// // //     });

// // //     // Call AI microservice for analysis
// // //     try {
// // //       const resp = await axios.post(`${AI_SERVICE_URL}/feedback/analyze`, {
// // //         copy_text,
// // //         feedback_text,
// // //         scores: scores || {},
// // //       }, { timeout: 30000 });

// // //       fb.ai_analysis = resp.data || {};
// // //     } catch (aiErr) {
// // //       // don't fail creation on AI error; store error for debugging
// // //       console.error("AI analyze error:", aiErr.message || aiErr);
// // //       fb.ai_analysis = { error: aiErr.message || String(aiErr) };
// // //     }

// // //     await fb.save();

// // //     return res.status(201).json({ message: "Feedback created", feedback: fb });
// // //   } catch (err) {
// // //     console.error("createFeedback error:", err);
// // //     return res.status(500).json({ message: "Server error", error: err.message });
// // //   }
// // // };

// // // /**
// // //  * GET list: /api/feedback
// // //  */
// // // exports.listFeedback = async (req, res) => {
// // //   try {
// // //     const items = await Feedback.find().sort({ createdAt: -1 }).limit(200).lean();
// // //     return res.json(items);
// // //   } catch (err) {
// // //     console.error("listFeedback error:", err);
// // //     return res.status(500).json({ message: "Server error", error: err.message });
// // //   }
// // // };

// // // /**
// // //  * GET single feedback by id: /api/feedback/:id
// // //  */
// // // exports.getFeedback = async (req, res) => {
// // //   try {
// // //     const item = await Feedback.findById(req.params.id).lean();
// // //     if (!item) return res.status(404).json({ message: "Not found" });
// // //     return res.json(item);
// // //   } catch (err) {
// // //     console.error("getFeedback error:", err);
// // //     return res.status(500).json({ message: "Server error", error: err.message });
// // //   }
// // // };

// // // /**
// // //  * Update feedback: e.g., resolve or update ai_analysis
// // //  * PATCH /api/feedback/:id
// // //  */
// // // exports.updateFeedback = async (req, res) => {
// // //   try {
// // //     const updates = req.body;
// // //     const item = await Feedback.findByIdAndUpdate(req.params.id, updates, { new: true }).lean();
// // //     if (!item) return res.status(404).json({ message: "Not found" });
// // //     return res.json({ message: "Updated", feedback: item });
// // //   } catch (err) {
// // //     console.error("updateFeedback error:", err);
// // //     return res.status(500).json({ message: "Server error", error: err.message });
// // //   }
// // // };

// // // backend/controllers/feedbackController.js
// // const axios = require("axios");
// // const Feedback = require("../models/Feedback");

// // const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://127.0.0.1:8002";

// // /**
// //  * Create feedback + call AI microservice
// //  */
// // exports.createFeedback = async (req, res) => {
// //   try {
// //     const userId = req.user?.id || req.body.userId || "anonymous";
// //     const { copyId, projectId, copy_text, feedback_text, scores } = req.body;

// //     if (!copy_text || !feedback_text) {
// //       return res
// //         .status(400)
// //         .json({ message: "copy_text and feedback_text required" });
// //     }

// //     const fb = new Feedback({
// //       userId,
// //       copyId: copyId || null,
// //       projectId: projectId || "",
// //       copy_text,
// //       feedback_text,
// //       scores: scores || {},
// //     });

// //     // CORRECTED AI ENDPOINT
// //     const aiUrl = `${AI_SERVICE_URL}/api/v1/feedback/analyze`;

// //     try {
// //       const resp = await axios.post(
// //         aiUrl,
// //         { copy_text, feedback_text, scores: scores || {} },
// //         { timeout: 30000 }
// //       );
// //       fb.ai_analysis = resp.data || {};
// //     } catch (err) {
// //       console.error("AI analyze error:", err.message);
// //       fb.ai_analysis = { error: err.message };
// //     }

// //     await fb.save();
// //     return res.status(201).json({ message: "Feedback created", feedback: fb });
// //   } catch (err) {
// //     console.error("createFeedback error:", err);
// //     return res.status(500).json({ message: err.message });
// //   }
// // };

// // /** List */
// // exports.listFeedback = async (req, res) => {
// //   try {
// //     const items = await Feedback.find()
// //       .sort({ createdAt: -1 })
// //       .limit(200)
// //       .lean();
// //     return res.json(items);
// //   } catch (err) {
// //     return res.status(500).json({ message: err.message });
// //   }
// // };

// // /** Single */
// // exports.getFeedback = async (req, res) => {
// //   try {
// //     const item = await Feedback.findById(req.params.id).lean();
// //     if (!item) return res.status(404).json({ message: "Not found" });
// //     return res.json(item);
// //   } catch (err) {
// //     return res.status(500).json({ message: err.message });
// //   }
// // };

// // /** Update */
// // exports.updateFeedback = async (req, res) => {
// //   try {
// //     const item = await Feedback.findByIdAndUpdate(
// //       req.params.id,
// //       req.body,
// //       { new: true }
// //     ).lean();
// //     if (!item) return res.status(404).json({ message: "Not found" });
// //     return res.json({ message: "Updated", feedback: item });
// //   } catch (err) {
// //     return res.status(500).json({ message: err.message });
// //   }
// // };


// // backend/controllers/feedbackController.js
// const axios = require("axios");
// const Feedback = require("../models/Feedback");
// const Copy = require("../models/Copy");

// const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://127.0.0.1:8002";

// /**
//  * Create feedback + AI analyze
//  */
// exports.createFeedback = async (req, res) => {
//   try {
//     const userId = req.user?.id || "anonymous";
//     const { copyId, projectId, copy_text, feedback_text, scores } = req.body;

//     if (!copy_text || !feedback_text) {
//       return res.status(400).json({ message: "copy_text and feedback_text required" });
//     }

//     // Create feedback record
//     const fb = new Feedback({
//       userId,
//       copyId: copyId || null,
//       projectId: projectId || "",
//       copy_text,
//       feedback_text,
//       scores: scores || {},
//     });

//     // Call AI refine endpoint
//     const aiUrl = `${AI_SERVICE_URL}/api/v1/feedback/analyze`;

//     let refinedCopy = "";
//     let refinedScores = {};

//     try {
//       const resp = await axios.post(
//         aiUrl,
//         { copy_text, feedback_text },
//         { timeout: 30000 }
//       );

//       refinedCopy = resp.data?.refined_copy || "";
//       refinedScores = resp.data?.scores || {};

//       fb.ai_analysis = resp.data || {};
//     } catch (err) {
//       console.error("AI analysis error:", err.message);
//       fb.ai_analysis = { error: err.message };
//     }

//     await fb.save();

//     return res.status(201).json({
//       message: "Feedback analyzed",
//       refined_copy: refinedCopy,
//       scores: refinedScores,
//       projectId,
//       copyId
//     });

//   } catch (err) {
//     console.error("createFeedback error:", err);
//     return res.status(500).json({ message: err.message });
//   }
// };

// backend/controllers/feedbackController.js
const axios = require("axios");
const Feedback = require("../models/Feedback");
const Copy = require("../models/Copy");

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://127.0.0.1:8002";

/**
 * CREATE FEEDBACK + AI ANALYZE
 */
exports.createFeedback = async (req, res) => {
  try {
    const userId = req.user?.id || "anonymous";
    const { copyId, projectId, copy_text, feedback_text, scores } = req.body;

    if (!copy_text || !feedback_text) {
      return res.status(400).json({ message: "copy_text and feedback_text required" });
    }

    const fb = new Feedback({
      userId,
      copyId: copyId || null,
      projectId: projectId || "",
      copy_text,
      feedback_text,
      scores: scores || {},
    });

    // AI CALL
    const aiUrl = `${AI_SERVICE_URL}/api/v1/feedback/analyze`;
    let refinedCopy = "";
    let refinedScores = {};

    try {
      const resp = await axios.post(aiUrl, { copy_text, feedback_text });

      refinedCopy = resp.data?.refined_copy || "";
      refinedScores = resp.data?.scores || {};
      fb.ai_analysis = resp.data || {};
    } catch (err) {
      fb.ai_analysis = { error: err.message };
    }

    await fb.save();

    return res.status(201).json({
      message: "Feedback analyzed",
      refined_copy: refinedCopy,
      scores: refinedScores,
      projectId,
      copyId,
    });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * LIST FEEDBACK
 */
exports.listFeedback = async (req, res) => {
  try {
    const items = await Feedback.find().sort({ createdAt: -1 }).limit(200);
    return res.json(items);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * GET SINGLE FEEDBACK
 */
exports.getFeedback = async (req, res) => {
  try {
    const item = await Feedback.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Not found" });

    return res.json(item);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * UPDATE FEEDBACK
 */
exports.updateFeedback = async (req, res) => {
  try {
    const item = await Feedback.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!item) return res.status(404).json({ message: "Not found" });

    return res.json({ message: "Updated", feedback: item });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
