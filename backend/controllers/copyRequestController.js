// const axios = require("axios");
// const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://localhost:8002";

// exports.generateFromRequest = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const { id } = req.params;
//     let requestDoc;

//     if (id) {
//       // load existing requestDoc (unchanged)
//     } else {
//       requestDoc = new CopyRequest({ userId, ...req.body });
//     }

//     requestDoc.status = "pending";
//     requestDoc.lastError = null;
//     await requestDoc.save();

//     // Build payload normalized for the AI service
//     const aiPayload = {
//       product_name: requestDoc.productName || requestDoc.product_name || requestDoc.product || "",
//       target_audience: requestDoc.targetAudience || requestDoc.target_audience || requestDoc.targetAudience || "",
//       format: (requestDoc.contentFormat || requestDoc.framework || "AIDA").toUpperCase(),
//       revision_instruction: requestDoc.specialInstructions || requestDoc.special_instructions || null,
//       persona_keywords: requestDoc.personaKeywords || requestDoc.persona_keywords || requestDoc.keyBenefits || [],
//       length_range: requestDoc.lengthConstraint || requestDoc.length_constraint || "",
//     };

//     let aiResponseData;
//     try {
//       const aiResp = await axios.post(`${AI_SERVICE_URL}/api/v1/generate`, aiPayload, { timeout: 25000 });
//       aiResponseData = aiResp.data;
//     } catch (aiErr) {
//       console.error("AI call failed:", aiErr.message || aiErr);
//       requestDoc.status = "failed";
//       requestDoc.lastError = aiErr.message || "AI service failed";
//       await requestDoc.save();
//       return res.status(502).json({ message: "AI service unavailable", error: requestDoc.lastError });
//     }

//     // Extract generated text and fields defensively
//     const generatedText = aiResponseData?.copy || aiResponseData?.generated || (typeof aiResponseData === "string" ? aiResponseData : null);
//     const rationaleText = aiResponseData?.rationale || aiResponseData?.explanation || "";

//     if (!generatedText) {
//       requestDoc.status = "failed";
//       requestDoc.lastError = "No generated text found in AI response";
//       await requestDoc.save();
//       return res.status(500).json({ message: "No generated text from AI" });
//     }

//     // determine next version
//     const lastCopy = await Copy.findOne({ projectId: requestDoc.projectId }).sort({ version: -1 }).lean();
//     const nextVersion = lastCopy ? lastCopy.version + 1 : 1;

//     const newCopy = new Copy({
//       projectId: requestDoc.projectId,
//       content: generatedText,
//       rationale: rationaleText,
//       version: nextVersion,
//       userId,
//       revisionInstruction: requestDoc.specialInstructions || null,
//     });
//     await newCopy.save();

//     requestDoc.generatedCopyId = newCopy._id;
//     requestDoc.status = "generated";
//     await requestDoc.save();

//     return res.status(201).json({
//       message: "Copy generated successfully",
//       copy: newCopy,
//       request: requestDoc,
//       ai_meta: aiResponseData, // optional: include raw AI metadata
//     });
//   } catch (err) {
//     console.error("Error generateFromRequest:", err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
