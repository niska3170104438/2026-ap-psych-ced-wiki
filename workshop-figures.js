(() => {
  const originalFigure = ({ file, title, concepts, alt, caption, scope }) => {
    const src = `assets/workshop/${file}`;
    return {
      source: "Psychology Workshop",
      src,
      pageUrl: src,
      figure: "Original classroom infographic",
      title,
      concepts,
      alt,
      caption,
      scope,
      artist: "Psychology Workshop",
      license: "Original classroom illustration",
      licenseUrl: src
    };
  };

  window.workshopFigures = {
    "1.1": [
      originalFigure({
        file: "twin-studies-nature-nurture-stick-figure.png",
        title: "Twin studies: estimating genetic and environmental influence",
        concepts: ["Twin studies"],
        alt: "Classroom infographic using paired Nailong mascots for identical twins and a Nailong–Meituan-kangaroo pair for fraternal twins across shared and different environments.",
        caption: "Researchers measure the same developmental outcome across many twin pairs, then compare correlations: stronger identical-versus-fraternal similarity suggests genetic influence, while stronger together-versus-apart similarity suggests environmental influence.",
        scope: "Twin studies estimate population-level contributions and gene–environment interplay; they do not prove genetic destiny or require researchers to separate twins."
      })
    ],

    "2.2": [
      originalFigure({
        file: "schema-kitchen-sorting-activity-cn.png",
        title: "图式分类挑战：厨房里会出现什么？",
        concepts: ["Schemas"],
        alt: "中文课堂活动图，包含十五张尚未分类的物品卡，学生需判断哪些物品会在厨房出现。",
        caption: "学生依据已有的“厨房图式”将物品分类，并讨论经验形成的心理框架如何帮助我们快速组织信息。",
        scope: "课堂活动不预设争议物品的唯一答案；重点是说明图式如何影响分类与判断。"
      }),
      originalFigure({
        file: "schema-bedroom-ambiguous-sorting-activity-cn.png",
        title: "图式分类挑战：容易混淆的卧室版本",
        concepts: ["Schemas"],
        alt: "中文课堂活动图，学生将十五张尚未分类的物品卡分为会在卧室出现和不会在卧室出现两类。",
        caption: "卧室版本保留电视、自行车、打印机、钢琴等边界物品，鼓励学生比较个人经验如何形成不同的卧室图式。",
        scope: "本活动没有唯一答案；学生需要说明分类理由，并区分个人经验、文化习惯和典型图式。"
      }),
      originalFigure({
        file: "what-is-schema-stick-figure-cn.png",
        title: "什么是图式？餐厅图式示例",
        concepts: ["Schemas"],
        alt: "中文简笔画通过餐厅情境展示过去经验如何形成图式，并帮助人们理解和预测新情境。",
        caption: "学生已有的餐厅经验形成心理框架；走进陌生餐厅时，这一图式帮助其预测看菜单、点餐、用餐和付款的流程。",
        scope: "图式能加快理解与组织信息，但也可能忽略例外或造成错误预期，并会随着新经验不断修正。"
      })
    ],

    "3.1": [
      originalFigure({
        file: "twin-studies-nature-nurture-stick-figure.png",
        title: "Using twin studies to examine nature and nurture",
        concepts: ["Nature and nurture"],
        alt: "Classroom infographic using Nailong and Meituan-kangaroo mascot pairs to show how twin comparisons examine nature and nurture in development.",
        caption: "Comparing genetically different twin groups and different rearing environments helps researchers estimate how heredity and experience contribute to developmental variation.",
        scope: "Nature and nurture interact; group correlations estimate influence and cannot determine an individual child’s outcome."
      })
    ],

    "3.6": [
      originalFigure({
        file: "chen-2009-culture-modesty-stick-figure.png",
        title: "Culture and modest behavior",
        concepts: ["Macrosystem", "Temperament"],
        alt: "Stick-figure summary comparing modest behavior across Hong Kong, Shanghai, Beijing, and Vancouver samples.",
        caption: "Chen and colleagues’ cross-cultural work uses self-effacement, other-enhancement, and avoiding attention to show that modest behavior can carry different social meanings across cultural settings.",
        scope: "Research-enrichment visual: use it to connect cultural context to development without treating every child in a culture as identical."
      }),
      originalFigure({
        file: "chen-2019-shyness-1-definition.png",
        title: "Shyness: one behavior, different meanings",
        concepts: ["Temperament", "Macrosystem"],
        alt: "Stick-figure introduction to shyness as social wariness whose meaning varies by culture and context.",
        caption: "Shyness involves social wariness or inhibition, but its meaning and consequences depend on the surrounding cultural context.",
        scope: "Based on Chen (2019); this panel introduces the construct rather than diagnosing an individual."
      }),
      originalFigure({
        file: "chen-2019-shyness-2-contextual-model.png",
        title: "A contextual model of shyness",
        concepts: ["Temperament", "Macrosystem", "Chronosystem"],
        alt: "Detailed stick-figure model linking culture, social expectations, relationships, and developmental outcomes of shyness.",
        caption: "The model links a child’s shy behavior with cultural values, social evaluations, relationships, and adjustment over time.",
        scope: "A conceptual summary of Chen (2019), not a claim that culture determines a fixed outcome."
      }),
      originalFigure({
        file: "chen-2019-shyness-3-context-change.png",
        title: "When culture changes, the meaning of shyness can change",
        concepts: ["Macrosystem", "Chronosystem"],
        alt: "Stick-figure timeline showing how social change can alter whether shyness is accepted or discouraged.",
        caption: "Economic and social change can shift which behaviors peers and adults reward, changing the developmental consequences associated with shyness.",
        scope: "A time-and-context illustration based on Chen (2019); it describes population patterns, not universal rules."
      })
    ],

    "4.1": [
      originalFigure({
        file: "attribution-biases-stick-figure.png",
        title: "Fundamental attribution error vs. self-serving bias",
        concepts: ["Fundamental attribution error", "Self-serving bias"],
        alt: "Two-panel stick-figure comparison of explaining another person’s behavior by character and protecting one’s own self-image.",
        caption: "The same school event contrasts overemphasizing another person’s traits with taking credit for success and blaming circumstances for failure.",
        scope: "A fictional comparison designed to distinguish two attribution patterns."
      }),
      originalFigure({
        file: "explanatory-styles-stick-figure.png",
        title: "Optimistic vs. pessimistic explanatory style",
        concepts: ["Explanatory style", "Optimistic explanatory style", "Pessimistic explanatory style"],
        alt: "Side-by-side stick figures giving optimistic and pessimistic explanations for a setback.",
        caption: "After the same setback, the optimistic explanation is temporary and specific, while the pessimistic explanation is stable, global, and self-blaming.",
        scope: "A simplified classroom example of explanatory tendencies, not a clinical assessment."
      }),
      originalFigure({
        file: "relative-deprivation-stick-figure.png",
        title: "Relative deprivation",
        concepts: ["Relative deprivation"],
        alt: "Stick figure feels deprived after comparing an adequate outcome with a peer’s better outcome.",
        caption: "Dissatisfaction grows from comparison with someone perceived as better off, even when the original outcome seemed acceptable.",
        scope: "A fictional example emphasizing perceived comparison rather than absolute poverty."
      }),
      originalFigure({
        file: "locus-of-control-stick-figure.png",
        title: "Internal vs. external locus of control",
        concepts: ["Locus of control"],
        alt: "Two-panel stick-figure comparison of attributing outcomes to personal actions or outside forces.",
        caption: "An internal locus emphasizes one’s actions and choices; an external locus emphasizes luck, fate, or powerful outside forces.",
        scope: "People can show different control beliefs across situations; this is not an all-or-nothing label."
      }),
      originalFigure({
        file: "mere-exposure-effect-purple-nailong.png",
        title: "Mere-exposure effect",
        concepts: ["Mere-exposure effect"],
        alt: "Purple cartoon mascot becomes more liked after repeated neutral encounters.",
        caption: "Repeated exposure to a previously neutral stimulus can increase familiarity and liking.",
        scope: "The purple mascot is a fictional teaching device; repetition does not guarantee liking in every context."
      })
    ],

    "4.2": [
      originalFigure({
        file: "confirmation-bias-vs-belief-perseverance-niu-lai.png",
        title: "Confirmation bias vs. belief perseverance",
        concepts: ["Confirmation bias", "Belief perseverance"],
        alt: "Niu Lai mascot compares seeking supporting evidence with holding a belief after its evidence is discredited.",
        caption: "Confirmation bias filters incoming evidence; belief perseverance keeps an existing conclusion alive even after its original support collapses.",
        scope: "A mascot-based comparison of two related but distinct thinking errors."
      }),
      originalFigure({
        file: "in-group-bias-stick-figure.png",
        title: "In-group bias",
        concepts: ["In-group bias"],
        alt: "Stick figures favor members wearing their own team color over an outsider.",
        caption: "People evaluate or reward members of their own group more favorably simply because they are perceived as insiders.",
        scope: "A fictional group example; it does not describe every decision made by group members."
      }),
      originalFigure({
        file: "just-world-and-victim-blaming-stick-figure.png",
        title: "Just-world phenomenon and victim blaming",
        concepts: ["Just-world phenomenon"],
        alt: "A stick-figure sequence shows an unfair event followed by the mistaken conclusion that the victim must deserve it.",
        caption: "Believing that people generally get what they deserve can encourage observers to explain misfortune by blaming the victim.",
        scope: "The visual critiques victim blaming; it does not endorse the observer’s conclusion."
      }),
      originalFigure({
        file: "nailong-meituan-kangaroo-disguise.png",
        title: "Who counts as an insider?",
        concepts: ["In-group bias", "Out-group homogeneity bias"],
        alt: "A yellow mascot disguised among similar kangaroo mascots prompts judgments about group membership.",
        caption: "Use the disguise scene to ask how labels, visual similarity, and expectations influence who is categorized as an insider or outsider.",
        scope: "An open-ended fictional prompt for group-categorization discussion, not evidence about any real group."
      })
    ],

    "4.3": [
      originalFigure({
        file: "obedience-vs-conformity-stick-figure.png",
        title: "Obedience vs. conformity",
        concepts: ["Obedience", "Conformity"],
        alt: "Two-panel stick-figure comparison of following an authority’s direct command and matching peer behavior.",
        caption: "Obedience responds to an authority’s command; conformity adjusts behavior or belief to align with a group.",
        scope: "A simplified distinction; real situations can contain both authority and peer pressure."
      }),
      originalFigure({
        file: "obedience-stick-figure.png",
        title: "Obedience to authority",
        concepts: ["Obedience"],
        alt: "Stick figure follows a direct instruction from a clearly identified authority figure.",
        caption: "Obedience occurs when a person changes behavior in response to a direct command from an authority.",
        scope: "A fictional classroom example, not a claim that authority removes personal responsibility."
      }),
      originalFigure({
        file: "prosocial-behavior-types-stick-figure.png",
        title: "Three routes to prosocial behavior",
        concepts: ["Altruism", "Social reciprocity norm", "Social responsibility norm"],
        alt: "Three-panel stick-figure comparison of altruism, reciprocity, and responsibility-based helping.",
        caption: "The panels distinguish helping without expected reward, helping those who helped us, and helping people who depend on assistance.",
        scope: "Motives can overlap in real life; the panels isolate the concepts for comparison."
      }),
      originalFigure({
        file: "diffusion-of-responsibility-v3.png",
        title: "Diffusion of responsibility",
        concepts: ["Diffusion of responsibility"],
        alt: "Several bystanders pass a fallen mascot while each assumes someone else will help.",
        caption: "As the number of bystanders grows, each individual may feel less personally responsible for acting.",
        scope: "A fictional bystander scene; actual helping also depends on ambiguity, competence, danger, and social cues."
      }),
      originalFigure({
        file: "nezha-poster-network.png",
        title: "A repeated message moving through a social network",
        concepts: ["Conformity", "Persuasion"],
        alt: "A central figure distributes the same movie image through a network of connected stick figures.",
        caption: "The network prompt helps students discuss how repeated messages and peer connections may contribute to social influence.",
        scope: "A fictional influence diagram; the image alone does not demonstrate that repetition caused persuasion."
      })
    ],

    "4.4": [
      originalFigure({
        file: "eight-defense-mechanisms-names-only-4x3.png",
        title: "Eight defense mechanisms at a glance",
        concepts: ["Ego defense mechanisms", "Denial", "Displacement", "Projection", "Rationalization", "Reaction formation", "Regression", "Repression", "Sublimation"],
        alt: "Four-by-three overview combining eight named defense mechanisms into one stick-figure study sheet.",
        caption: "A names-only review map for denial, displacement, projection, rationalization, reaction formation, regression, repression, and sublimation.",
        scope: "Freud’s defense mechanisms are psychodynamic concepts; this overview is for recognition and comparison."
      }),
      originalFigure({
        file: "denial-biff-muffy-stick-figure.png",
        title: "Denial: Biff acts as if the breakup never happened",
        concepts: ["Denial"],
        alt: "Biff waits at Muffy’s locker and plans dates as if they are still together after the breakup.",
        caption: "Biff refuses to accept the breakup’s reality and continues behaving as if the relationship is intact.",
        scope: "A fictional illustration of denial, not a diagnosis."
      }),
      originalFigure({
        file: "displacement-biff-stick-figure.png",
        title: "Displacement: anger moves to a safer target",
        concepts: ["Displacement"],
        alt: "After the breakup, Biff redirects anger toward his little brother, pet hamster, or football.",
        caption: "Biff shifts feelings from their original source onto less threatening substitute targets.",
        scope: "A fictional illustration of displacement; harming people or animals is not excused by the mechanism."
      }),
      originalFigure({
        file: "biff-1-projection-4x3.png",
        title: "Projection: ‘Muffy loves me’",
        concepts: ["Projection"],
        alt: "Biff attributes his own continuing love to Muffy by insisting that she loves him.",
        caption: "Biff assigns his own feelings to Muffy instead of acknowledging that the feelings are his.",
        scope: "A fictional four-by-three defense-mechanism example."
      }),
      originalFigure({
        file: "biff-2-rationalization-4x3.png",
        title: "Rationalization: ‘I can find someone better’",
        concepts: ["Rationalization"],
        alt: "Biff protects his self-esteem by claiming Muffy was not attractive, smart, or fun after all.",
        caption: "Biff invents a face-saving explanation that makes the painful outcome feel reasonable.",
        scope: "A fictional four-by-three defense-mechanism example."
      }),
      originalFigure({
        file: "biff-3-reaction-formation-4x3.png",
        title: "Reaction formation: ‘I hate Muffy’",
        concepts: ["Reaction formation"],
        alt: "Biff loudly claims to hate Muffy while a hidden heart suggests the opposite feeling.",
        caption: "Biff expresses the opposite of an unacceptable or threatening feeling.",
        scope: "A fictional four-by-three defense-mechanism example."
      }),
      originalFigure({
        file: "biff-4-regression-4x3.png",
        title: "Regression: returning to Fuzzy Kitten",
        concepts: ["Regression"],
        alt: "After the breakup, Biff sleeps with his favorite childhood stuffed animal for comfort.",
        caption: "Under stress, Biff returns to a behavior associated with an earlier developmental period.",
        scope: "A fictional four-by-three defense-mechanism example."
      }),
      originalFigure({
        file: "biff-5-sublimation-4x3.png",
        title: "Sublimation: turning distress into poetry",
        concepts: ["Sublimation"],
        alt: "Biff channels breakup feelings into writing and publishing a small book of poetry.",
        caption: "Biff redirects difficult impulses and emotion into a socially valued creative activity.",
        scope: "A fictional four-by-three defense-mechanism example."
      }),
      originalFigure({
        file: "biff-6-repression-4x3.png",
        title: "Repression: ‘Who?’",
        concepts: ["Repression"],
        alt: "When asked about Muffy, Biff replies Who as the relationship is pushed outside conscious awareness.",
        caption: "The example represents unconsciously blocking a distressing memory or feeling from awareness.",
        scope: "A fictional four-by-three illustration; repression is presented as a psychodynamic concept, not verified amnesia."
      })
    ],

    "4.7": [
      originalFigure({
        file: "display-rules-cultural-impact-stick-figure.png",
        title: "Display rules: culture shapes emotional expression",
        concepts: ["Display rules"],
        alt: "Two-panel stick-figure comparison in which Maya expresses the same pride modestly in one cultural context and openly in another.",
        caption: "Maya feels pride in both contexts, but culturally learned display rules guide whether she shares credit with the group or celebrates her achievement openly.",
        scope: "The two unnamed contexts illustrate possible cultural tendencies, not fixed national categories or rules for every individual."
      })
    ]
  };
})();
