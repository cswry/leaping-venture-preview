// Team names and order follow the published cohort pages. Amounts are in HKD.
// Use the gallery's PI IDs for 2026. Older teams have separate IDs, even for a returning PI.
window.LV_CONTENT = (() => {
  function team(year, id, slug, name, pi, amount, category, summary, description) {
    return {
      year, id, slug, name, pi, amount, category, summary, description,
      url: 'https://leaping-venture-website.vercel.app/teams/' + year + '#' + slug
    };
  }

  return {
    teams: [
      team(2026, 'wenqi-fan', 'glassguard', 'GlassGuard', 'Wenqi Fan', 1500000, 'Operations',
        'Smart glasses guide property inspectors and record what needs repair.',
        'Inspectors can follow a checklist hands-free and capture problems as they see them. A reviewer checks the evidence, assigns repairs and tracks each issue through to completion. The first pilot focuses on car parks and building facilities.'),
      team(2026, 'yan-liu', 'neuresi', 'NEURESI', 'Fiona Yan Liu', 1500000, 'Health',
        'The team studies whether brain activity during a nap can reveal how people respond to stress.',
        'An EEG headset records brain activity during a short nap. The team is developing a way to turn these signals into a resilience score that researchers can study alongside responses to questionnaires.'),
      team(2026, 'jason-zhang', 'sightread', 'SightRead Assist', 'Jason Chen Zhang', 1500000, 'Education',
        'Readers with dyslexia can follow spoken text with synchronised highlighting.',
        'SightRead Assist adapts how English and Traditional Chinese text appears while preserving its meaning. Readers can listen in Cantonese or English, focus on one passage at a time or explore a mind map.'),
      team(2026, 'allen-au', 'privacy-wallet', 'Privacy Wallet', 'Allen Man Ho Au', 1500000, 'Privacy',
        'A digital wallet lets people transfer or exchange tokens privately while keeping control of their funds.',
        'The wallet generates cryptographic proofs on the user’s device. The team is working to reduce the time and memory these proofs require so people can use them for everyday transfers and swaps.'),
      team(2026, 'peter-ng', 'peop-care', 'PEOP-CARE', 'Peter Ng', 1500000, 'Health',
        'Occupational therapists can follow how older adults manage everyday activities at home.',
        'Therapists set goals for tasks such as bathing or moving between a bed and a chair. The system brings together assessments, home sensor readings and conversations to help therapists review progress and adjust care plans.'),
      team(2026, 'yining-di', 'embodied-ai', 'Collaborative Embodied AI', 'Yining Di', 1200000, 'Robotics',
        'The team is developing surgical robots that respond to tissue movement during ultrasound-guided procedures.',
        'The project combines live ultrasound feedback with guidance from clinical specialists. The team uses virtual reality to test how a robot could adjust its movements during needle placement and tumour ablation.'),
      team(2026, 'jing-li', 'ai-navigation', 'Heterogeneous AI Navigation', 'Amelia Jing Li', 1200000, 'Accessibility',
        'Augmented reality glasses guide people with visual impairments through indoor spaces.',
        'In stations, shopping centres and offices, satellite navigation can lose its signal. The team combines Bluetooth and ultra-wideband positioning with glasses that display directions and safety prompts.'),
      team(2026, 'xiangmeng-wang', 'execution-assurance', 'Execution Assurance', 'Xiangmeng Wang', 1200000, 'Operations',
        'The system checks orders and payments before an automated kitchen starts preparing food.',
        'A customer may place an order through an AI assistant that controls several machines. The team is building checks that determine which actions cooking robots, coffee machines and vending equipment can carry out.'),
      team(2026, 'haoyang-li', 'nexusalpha', 'NexusAlpha', 'Haoyang Li', 1200000, 'Finance',
        'A research tool traces how news about one company may affect other businesses.',
        'NexusAlpha maps relationships between companies and follows how an event might affect each one. Analysts can inspect the links behind a result through a dashboard or ask follow-up questions in a chat.'),
      team(2026, 'zackary-sin', 'digital-nanny', 'Digital Nanny', 'Zackary Sin', 750000, 'Education',
        'Interactive stories invite young children to count, recognise animals and practise words.',
        'Short activities appear throughout a story, giving children a chance to respond as they watch. Parents can review which activities held their child’s attention and how they took part.'),
      team(2026, 'yongqi-li', 'medimage-foundry', 'MedImage Foundry', 'Yongqi Li', 750000, 'Health',
        'A research platform helps teams build and test AI models for medical images.',
        'Researchers can plan a study, prepare imaging data and review model performance in one workspace. The project covers CT, MRI and ultrasound, with a specialist reviewing key decisions throughout development.'),
      team(2026, 'changmeng-zheng', 'forgent', 'Forgent', 'Changmeng Zheng', 600000, 'Robotics',
        'Robotics suppliers can search engineering records and identify potential customers.',
        'Forgent connects technical drawings, parts lists and test records. AI tools help suppliers analyse engineering questions, find business leads and prepare recommendations for a specialist to review.'),
      team(2026, 'wenjie-li', 'bonnei', 'BONNEI', 'Wenjie Li', 600000, 'Health',
        'A tabletop companion helps older adults use apps and home devices by speaking to it.',
        'The compact device gives people a familiar way to request services and control connected equipment. With permission, it remembers personal preferences and routines so it can adapt its responses over time.'),

      // The programme publishes the 2023 budget and funding tiers, but no per-team amounts.
      team(2023, '2023-stockazine', 'stockazine', 'Stockazine', 'Henry Chan', null, 'Finance',
        'Stockazine combines analyst research and public voting to study Hong Kong stocks.',
        'The project brings together professional commentary, signals from investment contests and AI analysis. It gives readers a way to compare different views of companies listed in Hong Kong.'),
      team(2023, '2023-sqlchat', 'sqlchat', 'SQLChat', 'Xiao Huang', null, 'Data',
        'Employees can ask questions about company data in everyday language.',
        'SQLChat maps the relationships in a database, translates each question into a SQL query and retrieves the relevant records. Users can then explore the answer in charts without having to write code.'),
      team(2023, '2023-aigc-visuals', 'aigc-visuals', 'AIGC-Driven Creative Visuals', 'Li Ping', null, 'Creative',
        'Generative AI helps brand designers turn ideas into visual concepts.',
        'Working with TheSEA Inc., the team is exploring how designers can develop campaign imagery faster. The work focuses on production stages that typically require photography or computer graphics.'),
      team(2023, '2023-musicgpt', 'musicgpt', 'MusicGPT', 'Yan Liu', null, 'Creative',
        'Composers can use conversation to create and revise a piece of music.',
        'MusicGPT lets a user develop a musical idea over several exchanges and adapt the same piece for different settings. The project draws on PolyU research into musical structure and composition quality.'),
      team(2023, '2023-pixsurety', 'pixsurety', 'PixSurety', 'Xingye Lu', null, 'Privacy',
        'A mobile app helps viewers verify the origin and editing history of a photograph.',
        'PixSurety signs a record when someone takes a photo. It combines the C2PA standard with cryptographic proofs so a viewer can check whether the changes made to an image were permitted.'),
      team(2023, '2023-shield', 'shield', 'S.H.I.E.L.D.', 'Peter Ng', null, 'Insurance',
        'A planning tool helps insurance teams manage workplace injury cases.',
        'The project builds on Smart Work Injury Management. It helps agents and case managers plan sick leave and rehabilitation, and gives them a shared process for contributing and reviewing case information.')
    ],

    steps: [
      { title: 'Apply', description: 'A COMP faculty member at Research Assistant Professor rank or above leads the application. Submit the fund application form, a pitch deck, milestones, a budget and CVs for the team.' },
      { title: 'Present', description: 'Shortlisted teams have ten minutes to present their project. The panel then asks questions about the proposal.' },
      { title: 'Assess', description: 'COMP reviewers and external experts from industry and investment assess the proposal against six criteria.' },
      { title: 'Receive support', description: 'The principal investigator manages the project budget. Funding normally runs for up to three years, with each further instalment subject to an annual progress review.' }
    ],
    criteria: [
      { name: 'Product originality', weight: 25 },
      { name: 'Potential market size', weight: 15 },
      { name: 'Business plan feasibility', weight: 15 },
      { name: 'Team suitability', weight: 15 },
      { name: 'Technical strength', weight: 15 },
      { name: 'Realistic milestones and budget', weight: 15 }
    ],
    internalPanel: 'Prof. Qing Li, Prof. Allen Au, Prof. Andy Chun, Prof. Yan Liu, Prof. Yu Pei and Dr. Lotto Lai',
    contact: 'yan.liu@polyu.edu.hk',
    faq: [
      { q: 'When does a team receive its funding?', a: 'Funding normally lasts up to three years. The team submits a progress report each year. Once reviewers approve it, the university releases the next instalment. A final report is due at the end of the project.' },
      { q: 'Can teams apply for additional Cyberport funding?', a: 'The department may recommend funded teams for the HKIE fast track to Cyberport entrepreneurship programmes. Successful applicants can receive an additional HK$100,000 to HK$500,000.' },
      { q: 'What does the programme ask of funded startups?', a: 'Teams should acknowledge COMP as an early funder. The department encourages successful startups to offer its students internships and jobs. The 2023 briefing also invited companies reaching US$10 million in annual income to consider contributing up to 10% of their income to the team’s research.' },
      { q: 'Who can answer questions about the programme?', a: 'Email Prof. Fiona Yan Liu at yan.liu@polyu.edu.hk with “Leaping Venture 2026” in the subject line.' }
    ]
  };
})();
