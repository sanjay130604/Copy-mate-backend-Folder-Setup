// validators/personaValidator.js
const Joi = require("joi");

const createPersonaSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  description: Joi.string().max(2000).allow("", null),
  tone: Joi.string().max(100).allow("", null),
  audience: Joi.string().max(200).allow("", null),
  goals: Joi.array().items(Joi.string().max(200)).optional(),
  painPoints: Joi.string().max(2000).allow("", null),
  decisionFactors: Joi.string().max(2000).allow("", null),
  metadata: Joi.object().optional(),
});

const updatePersonaSchema = Joi.object({
  name: Joi.string().min(1).max(100),
  description: Joi.string().max(2000).allow("", null),
  tone: Joi.string().max(100).allow("", null),
  audience: Joi.string().max(200).allow("", null),
  goals: Joi.array().items(Joi.string().max(200)),
  painPoints: Joi.string().max(2000).allow("", null),
  decisionFactors: Joi.string().max(2000).allow("", null),
  metadata: Joi.object(),
}).min(1);

module.exports = { createPersonaSchema, updatePersonaSchema };
