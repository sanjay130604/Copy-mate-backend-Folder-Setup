// backend/controllers/aiController.js
const axios = require("axios");
const mongoose = require("mongoose");
const CopyRequest = require("../models/CopyRequest");
const Copy = require("../models/Copy");
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://127.0.0.1:8002";

const normalizeString = (v) => (typeof v === "string" ? v.trim() : "");

/**
 * Helper: call external AI service with a payload, returns ai response or throws
 */
const callAiService = async (payload, timeout = 30000) => {
  const resp = await axios.post(`${AI_SERVICE_URL}/api/v1/generate`, payload, {
    timeout,
  });
  return resp.data;
};

/**
 * GET proxy example (optional)
 */
exports.getFrameworksProxy = async (req, res) => {
  try {
    const { data } = await axios.get(`${AI_SERVICE_URL}/api/v1/frameworks`);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.suggestFrameworkProxy = async (req, res) => {
  try {
    const { data } = await axios.post(
      `${AI_SERVICE_URL}/api/v1/framework/suggest`,
      req.body
    );
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message });
  }
};

/**
 * Generate a new AI copy and automatically save it (tracked via CopyRequest if id provided, else creates one)
 * POST /api/ai/generate (optionally pass :id in body to use existing CopyRequest)
 */
exports.generateAndSaveCopy = async (req, res) => {
  try {
    // prefer authenticated user from middleware (if provided)
    const userId = req.user?.id || req.body.userId || null;
    const incomingRequestId = req.body.requestId || req.params.id || null;
    let requestDoc = null;

    if (incomingRequestId && mongoose.Types.ObjectId.isValid(incomingRequestId)) {
      requestDoc = await CopyRequest.findById(incomingRequestId);
      if (!requestDoc) {
        // continue and create new request below
        requestDoc = null;
      }
    }

    // If no existing requestDoc, create one using incoming body fields
    if (!requestDoc) {
      const projectId = req.body.projectId || new mongoose.Types.ObjectId().toString();
      requestDoc = new CopyRequest({
        userId: userId || req.body.userId || "anonymous",
        projectId,
        product_name: normalizeString(req.body.product_name || req.body.productName || ""),
        target_audience: normalizeString(req.body.target_audience || req.body.targetAudience || ""),
        framework: normalizeString((req.body.framework || "AIDA").toUpperCase()),
        format: normalizeString((req.body.format || "EMAIL").toUpperCase()),
        tone: normalizeString(req.body.tone || "Neutral"),
        revision_instruction: normalizeString(req.body.special_instructions || req.body.revision_instruction || ""),
        persona_keywords: req.body.persona_keywords || [],
        length_range: req.body.length_range || "",
        extras: req.body.extras || {},
        status: "pending",
      });
      await requestDoc.save();
    } else {
      // ensure status
      requestDoc.status = "pending";
      requestDoc.lastError = null;
      await requestDoc.save();
    }

    // Prepare AI payload for microservice
    const aiPayload = {
      product_name: requestDoc.product_name || "",
      target_audience: requestDoc.target_audience || "",
      framework: (requestDoc.framework || "AIDA").toUpperCase(),
      format: (requestDoc.format || "EMAIL").toUpperCase(),
      tone: requestDoc.tone || "Neutral",
      revision_instruction: requestDoc.revision_instruction || null,
      persona_keywords: requestDoc.persona_keywords || [],
      length_range: requestDoc.length_range || "",
      extras: requestDoc.extras || {},
    };

    // Call AI microservice
    let aiResponseData;
    try {
      aiResponseData = await callAiService(aiPayload);
    } catch (aiErr) {
      console.error("AI call failed:", aiErr.message || aiErr);
      requestDoc.status = "failed";
      requestDoc.lastError = aiErr.message || "AI service failed";
      await requestDoc.save();
      return res.status(502).json({
        message: "AI service unavailable",
        error: requestDoc.lastError,
      });
    }

    // Extract AI-generated content (defensive)
    const generatedText =
      aiResponseData?.output ||
      aiResponseData?.copy ||
      aiResponseData?.content ||
      aiResponseData?.generated ||
      (typeof aiResponseData === "string" ? aiResponseData : "");

    const rationaleText =
      aiResponseData?.reasoning ||
      aiResponseData?.rationale ||
      aiResponseData?.explanation ||
      JSON.stringify(aiResponseData || {});

    if (!generatedText) {
      requestDoc.status = "failed";
      requestDoc.lastError = "No generated text found in AI response";
      await requestDoc.save();
      return res.status(500).json({ message: "No generated text from AI service" });
    }

    // Determine next version for the project
    const lastCopy = await Copy.findOne({ projectId: requestDoc.projectId }).sort({
      version: -1,
    }).lean();
    const nextVersion = lastCopy ? lastCopy.version + 1 : 1;

    // Save new Copy document with full meta
    const newCopy = new Copy({
      projectId: requestDoc.projectId,
      userId: requestDoc.userId || userId || "anonymous",
      product_name: requestDoc.product_name || "",
      target_audience: requestDoc.target_audience || "",
      framework: aiPayload.framework,
      format: aiPayload.format,
      tone: aiPayload.tone,
      content: generatedText,
      rationale: rationaleText,
      version: nextVersion,
      ai_meta: aiResponseData || {},
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await newCopy.save();

    // Update requestDoc
    requestDoc.generatedCopyId = newCopy._id;
    requestDoc.status = "generated";
    requestDoc.lastError = null;
    await requestDoc.save();

    return res.status(201).json({
      message: "AI copy generated and saved successfully",
      copy: newCopy,
      request: requestDoc,
      ai_meta: aiResponseData,
    });
  } catch (err) {
    console.error("Error in generateAndSaveCopy:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * Generate directly from request body (no CopyRequest document)
 */
exports.generateFromRequest = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId || "anonymous";
    const projectId = req.body.projectId || new mongoose.Types.ObjectId().toString();

    const aiPayload = {
      product_name: normalizeString(req.body.product_name || req.body.productName || ""),
      target_audience: normalizeString(req.body.target_audience || req.body.targetAudience || ""),
      framework: (req.body.framework || "AIDA").toUpperCase(),
      format: (req.body.format || "EMAIL").toUpperCase(),
      tone: req.body.tone || "Neutral",
      revision_instruction: normalizeString(req.body.revision_instruction || req.body.special_instructions || ""),
      persona_keywords: req.body.persona_keywords || [],
      length_range: req.body.length_range || "",
      extras: req.body.extras || {},
    };

    let aiResponseData;
    try {
      aiResponseData = await callAiService(aiPayload);
    } catch (aiErr) {
      console.error("AI call failed:", aiErr?.message || aiErr);
      return res
        .status(502)
        .json({ message: "AI service unavailable", error: aiErr?.message || String(aiErr) });
    }

    const generatedText =
      aiResponseData?.output ||
      aiResponseData?.copy ||
      aiResponseData?.content ||
      aiResponseData?.generated ||
      (typeof aiResponseData === "string" ? aiResponseData : "");

    const rationaleText =
      aiResponseData?.reasoning ||
      aiResponseData?.rationale ||
      aiResponseData?.explanation ||
      JSON.stringify(aiResponseData || {});

    if (!generatedText)
      return res.status(500).json({ message: "No generated text from AI service" });

    // Determine next version
    const lastCopy = await Copy.findOne({ projectId }).sort({ version: -1 }).lean();
    const nextVersion = lastCopy ? lastCopy.version + 1 : 1;

    // Save new Copy
    const newCopy = new Copy({
      projectId,
      userId,
      product_name: aiPayload.product_name,
      target_audience: aiPayload.target_audience,
      framework: aiPayload.framework,
      format: aiPayload.format,
      tone: aiPayload.tone,
      content: generatedText,
      rationale: rationaleText,
      version: nextVersion,
      ai_meta: aiResponseData || {},
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await newCopy.save();

    return res.status(201).json({
      message: "AI copy generated and saved successfully",
      copy: newCopy,
      ai_meta: aiResponseData,
    });
  } catch (err) {
    console.error("Error in generateFromRequest:", err);
    return res.status(500).json({ message: "Server error", error: err.message || String(err) });
  }
};

exports.analyzeFeedbackForCopy = async (req, res) => {
  try {
    const { copyId } = req.body;
    if (!copyId) return res.status(400).json({ message: "copyId required" });

    const copyDoc = await Copy.findById(copyId).lean();
    if (!copyDoc) return res.status(404).json({ message: "Copy not found" });

    const resp = await axios.post(
      `${AI_SERVICE_URL}/api/v1/feedback/analyze`,
      {
        copy_text: copyDoc.content,
        feedback_text:
          req.body.feedback_text ||
          "Please analyze tone, clarity and CTA.",
        scores: req.body.scores || {},
      },
      { timeout: 30000 }
    );

    return res.json({ analysis: resp.data });
  } catch (err) {
    console.error("analyzeFeedbackForCopy error:", err);
    return res.status(500).json({ message: err.message });
  }
};
