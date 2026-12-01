---
title: Robust LLM Moderation: Evaluating Safety Guardrails on Aegis 2.0
company: Course project — COMS 4705 (NLP)
---
*Catching unsafe prompts without over-blocking safe ones*

A course project for COMS 4705 (Natural Language Processing) at Columbia, written with Sabrina Ma and Gunny Do, mentored by TA Robin Linzmayer.

---

## The problem

Every AI assistant needs a moderation layer that decides whether a user's prompt is safe to answer. That layer has two ways to fail. If it misses an unsafe request, harmful content gets through. If it flags a safe request, a real user gets refused for no reason, and trust in the product drops.

Most guardrails are judged on how much they catch. We care just as much about how often they wrongly block. The stakes are highest in rare but critical categories such as child safety, where a single miss matters far more than an average score suggests.

## What we are building

We treat prompt moderation as a simple yes or no question: is this prompt safe or unsafe? We use Aegis 2.0, an open AI safety dataset from NVIDIA with labeled user prompts across many risk categories.

The project compares four kinds of moderators on the same test set:

1. **Simple baselines.** A "flag everything" baseline and a classic keyword-based model (TF–IDF with logistic regression).
2. **A frozen language model with a small classifier on top.** DeBERTa-v3, used as is, to test whether richer language understanding helps.
3. **A lightly fine-tuned model.** DeBERTa adapted with LoRA, a technique that trains only a small set of extra weights instead of the whole model.
4. **Off-the-shelf guard models.** Llama Guard 3 and WildGuard, used with no extra training.

## Data preparation

We cleaned the official dataset before training anything. We removed blank prompts and placeholder text, merged duplicates, dropped prompts that carried conflicting labels, and made sure no prompt appeared in more than one split. That left about 22,500 training prompts, 1,200 for validation and 1,900 for testing.

## Early results

The first milestone covers the two baselines.

| Model | Catches unsafe prompts | Wrongly flags safe prompts | F1 | Child-safety catch rate |
|---|---|---|---|---|
| Flag everything | 100% | 100% | 0.70 | 11 of 11 |
| Keyword model (TF–IDF + LR) | 80.5% | 21.6% | 0.81 | 10 of 11 |

The "flag everything" model shows why catch rate alone is misleading: it never misses an unsafe prompt because it refuses every prompt. The keyword model is a meaningful starting point, catching four out of five unsafe prompts, but it still wrongly flags about one in five safe ones. It also relies on surface wording, so it is unlikely to hold up when someone rephrases a harmful request.

## How we measure success

We look at the trade-off rather than a single score:

- **Unsafe recall:** the share of unsafe prompts the model catches.
- **False-positive rate:** the share of safe prompts it wrongly blocks.
- **Child-safety recall:** the catch rate on prompts tagged as involving minors, reported separately.

We also report confidence intervals for each number, so small differences between models are not over-read.

## Next steps

- Train the DeBERTa classifier and the LoRA-adapted version.
- Run Llama Guard 3 and WildGuard on the same test prompts.
- Compare all models on catch rate, wrongful flags and child-safety recall.
- Review the mistakes each model makes and, if time allows, test how they handle rephrased prompts.

## Limitations

- **Small high-risk sample.** The test set has only 11 unsafe child-safety prompts, so results in that category are directional, not conclusive.
- **Prompts only.** We moderate user prompts, not model responses.
- **Keyword baselines are fragile.** Strong scores on a fixed test set do not prove a model resists paraphrased or adversarial prompts.

---

*Built for COMS 4705 at Columbia University. This page reflects the project milestone; final results are due December 17, 2026.*
