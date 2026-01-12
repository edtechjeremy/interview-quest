// Interview Skills Quiz - Multiple Choice Questions
const questionsDatabase = {
    behavioral: [
        {
            id: "b1",
            question: "What does STAR stand for in the STAR method for answering behavioral questions?",
            options: [
                "Situation, Task, Action, Result",
                "Story, Timing, Answer, Reflection",
                "Start, Talk, Analyze, Respond",
                "Scenario, Team, Approach, Review"
            ],
            correct: 0,
            explanation: "STAR stands for Situation, Task, Action, Result. This framework helps you structure behavioral interview answers clearly and concisely."
        },
        {
            id: "b2",
            question: "When answering 'Tell me about yourself', you should:",
            options: [
                "Give your complete life story from childhood",
                "Share a brief professional summary relevant to the role",
                "Only mention your current job",
                "Talk about your hobbies and personal interests"
            ],
            correct: 1,
            explanation: "Keep it professional and relevant! Give a 2-3 minute summary of your background, key experiences, and why you're excited about this opportunity."
        },
        {
            id: "b3",
            question: "How long should your answer to a behavioral question typically be?",
            options: [
                "30 seconds or less",
                "1-3 minutes",
                "5-10 minutes",
                "As long as needed to tell the full story"
            ],
            correct: 1,
            explanation: "Aim for 1-3 minutes. This gives you enough time to tell a complete story with STAR while keeping the interviewer engaged."
        },
        {
            id: "b4",
            question: "When asked about a weakness, you should:",
            options: [
                "Say you have no weaknesses",
                "Share a strength disguised as a weakness",
                "Share a real weakness and how you're improving it",
                "Blame others for your weaknesses"
            ],
            correct: 2,
            explanation: "Be honest about a real weakness, but show self-awareness and growth by explaining how you're actively working to improve it."
        },
        {
            id: "b5",
            question: "What's the best approach when you don't know the answer to a question?",
            options: [
                "Make something up quickly",
                "Say 'I don't know' and move on",
                "Acknowledge it, share your thought process, and ask clarifying questions",
                "Change the subject to something you do know"
            ],
            correct: 2,
            explanation: "Honesty is key! Say you don't know, but show your problem-solving by thinking through it aloud or asking clarifying questions."
        },
        {
            id: "b6",
            question: "When describing a past failure, you should focus on:",
            options: [
                "Blaming external circumstances",
                "Minimizing the failure",
                "What you learned and how you've improved",
                "Why it wasn't really your fault"
            ],
            correct: 2,
            explanation: "Own the failure and emphasize growth! Interviewers want to see self-awareness, accountability, and how you learn from mistakes."
        },
        {
            id: "b7",
            question: "How many questions should you prepare to ask the interviewer?",
            options: [
                "None - they should do all the asking",
                "1-2 questions",
                "3-5 thoughtful questions",
                "10+ questions to show enthusiasm"
            ],
            correct: 2,
            explanation: "Prepare 3-5 thoughtful questions about the role, team, company culture, and growth opportunities. It shows genuine interest and helps you evaluate the fit."
        },
        {
            id: "b8",
            question: "When should you send a thank-you email after an interview?",
            options: [
                "Within 24 hours",
                "After one week",
                "Only if they contact you first",
                "Thank-you emails are unnecessary"
            ],
            correct: 0,
            explanation: "Send a thank-you email within 24 hours! It shows professionalism, reinforces your interest, and gives you a chance to add anything you forgot to mention."
        },
        {
            id: "b9",
            question: "What should you do if the interviewer is running late?",
            options: [
                "Leave after 10 minutes",
                "Call them repeatedly",
                "Wait patiently and stay flexible",
                "Reschedule immediately"
            ],
            correct: 2,
            explanation: "Stay patient and flexible! Things happen. Use the extra time to review your notes and mentally prepare. Your grace under pressure will be noticed."
        },
        {
            id: "b10",
            question: "Which is the BEST example of quantifying an achievement?",
            options: [
                "I improved the process significantly",
                "I made the team more efficient",
                "I reduced processing time by 40%, saving 10 hours per week",
                "I did a really good job on the project"
            ],
            correct: 2,
            explanation: "Always use specific numbers! '40% reduction' and '10 hours saved' are concrete and memorable. Vague words like 'significantly' don't have the same impact."
        },
        {
            id: "b11",
            question: "When discussing salary expectations, you should:",
            options: [
                "Always give a number first",
                "Research market rates and provide a range based on your value",
                "Ask for the highest possible amount",
                "Say you'll accept any salary"
            ],
            correct: 1,
            explanation: "Do your research! Know market rates for your role/location and provide a range. Ask about their budget too - negotiation is a two-way conversation."
        },
        {
            id: "b12",
            question: "What's the appropriate attire if the dress code is 'business casual'?",
            options: [
                "Suit and tie",
                "Jeans and t-shirt",
                "Dress pants/skirt with collared shirt or blouse",
                "Whatever you're most comfortable in"
            ],
            correct: 2,
            explanation: "Business casual means professional but not formal. Think dress pants, khakis, or skirts with collared shirts, blouses, or sweaters. When in doubt, dress slightly more formal."
        },
        {
            id: "b13",
            question: "The best way to handle a group interview is to:",
            options: [
                "Only address the most senior person",
                "Make eye contact and engage with everyone",
                "Focus on standing out above other candidates",
                "Let others do most of the talking"
            ],
            correct: 1,
            explanation: "Engage with everyone! Make eye contact with all interviewers when answering, and show respect for fellow candidates. It's about collaboration, not competition."
        },
        {
            id: "b14",
            question: "If asked about why you left your last job, avoid:",
            options: [
                "Being honest about seeking growth",
                "Mentioning company restructuring",
                "Complaining about your old boss or coworkers",
                "Discussing wanting new challenges"
            ],
            correct: 2,
            explanation: "Never speak negatively about previous employers! Frame your reason positively - seeking growth, new challenges, better fit, or exciting opportunities."
        },
        {
            id: "b15",
            question: "What's the best strategy for a phone or video interview?",
            options: [
                "Multitask since they can't see you",
                "Test tech beforehand, find a quiet space, and dress professionally",
                "It's less important than in-person, so relax your preparation",
                "Keep it as casual as possible"
            ],
            correct: 1,
            explanation: "Treat it like an in-person interview! Test your tech 15 minutes early, find a quiet well-lit space, dress professionally (even for phone), and eliminate distractions."
        }
    ],
    technical: [
        {
            id: "t1",
            question: "During a technical interview, if you get stuck on a coding problem, you should:",
            options: [
                "Sit silently until you figure it out",
                "Give up and move to the next problem",
                "Think out loud and explain your approach",
                "Ask for the answer immediately"
            ],
            correct: 2,
            explanation: "Think out loud! Interviewers want to see your problem-solving process. Explain your approach, ask clarifying questions, and work through it step by step."
        },
        {
            id: "t2",
            question: "What's the STAR method equivalent for technical problem-solving?",
            options: [
                "Understand, Plan, Implement, Test",
                "Code first, debug later",
                "Google, Copy, Paste, Submit",
                "Think, Write, Run, Hope"
            ],
            correct: 0,
            explanation: "Good developers follow a process: Understand the problem, Plan your approach, Implement the solution, and Test thoroughly. Never jump straight to coding!"
        },
        {
            id: "t3",
            question: "When asked to explain your past projects, focus on:",
            options: [
                "Every technical detail and line of code",
                "Only the technologies you used",
                "The problem solved, your approach, and the impact",
                "How difficult it was"
            ],
            correct: 2,
            explanation: "Tell the story! What problem did it solve? What was your approach? What impact did it have? Technical details are important but context matters more."
        },
        {
            id: "t4",
            question: "Which is the BEST answer for 'What's your experience with [technology you don't know]'?",
            options: [
                "Pretend you know it",
                "'I haven't used it, but here's a similar technology I've used and I learn quickly'",
                "'I don't know it' and stop there",
                "Change the subject"
            ],
            correct: 1,
            explanation: "Be honest but show value! Acknowledge you haven't used it, relate it to what you DO know, and emphasize your ability to learn quickly with examples."
        },
        {
            id: "t5",
            question: "When whiteboarding code, you should:",
            options: [
                "Write perfect, bug-free code immediately",
                "Talk through your approach first, then code",
                "Stay completely silent while coding",
                "Erase and restart frequently"
            ],
            correct: 1,
            explanation: "Always talk through your approach first! Explain your plan, confirm understanding, THEN start coding. This shows structured thinking and catches misunderstandings early."
        },
        {
            id: "t6",
            question: "What should you do when you finish a coding problem in an interview?",
            options: [
                "Immediately say you're done",
                "Test with examples, consider edge cases, and discuss optimization",
                "Ask for the next problem",
                "Sit back and relax"
            ],
            correct: 1,
            explanation: "Never stop at 'done'! Test your solution with examples, think about edge cases, discuss time/space complexity, and mention potential optimizations. Show thoroughness!"
        },
        {
            id: "t7",
            question: "When discussing technical tradeoffs, you should:",
            options: [
                "Always pick the most complex solution",
                "Say there are no tradeoffs",
                "Explain pros and cons of different approaches",
                "Only mention the benefits"
            ],
            correct: 2,
            explanation: "Show critical thinking! Good engineers understand tradeoffs. Discuss different approaches, their pros/cons, and why you'd choose one in this specific context."
        },
        {
            id: "t8",
            question: "What's the best way to answer 'How do you stay current with technology?'",
            options: [
                "'I read everything on the internet'",
                "'I don't, I focus on what I know'",
                "List specific blogs, courses, projects, or communities you engage with",
                "'I learn on the job only'"
            ],
            correct: 2,
            explanation: "Be specific! Mention actual blogs you read, courses you take, side projects you build, meetups you attend. Show genuine curiosity and continuous learning."
        },
        {
            id: "t9",
            question: "When asked about a bug you fixed, emphasize:",
            options: [
                "How obvious the bug was",
                "Your systematic debugging process",
                "That someone else created the bug",
                "That it was easy to fix"
            ],
            correct: 1,
            explanation: "Showcase your process! Explain how you identified the issue, your debugging steps, how you fixed it, and what you did to prevent similar bugs."
        },
        {
            id: "t10",
            question: "If asked about version control, which shows the BEST understanding?",
            options: [
                "'I use Git to save my code'",
                "'I commit code with clear messages, use branches for features, and collaborate via PRs'",
                "'Version control isn't important'",
                "'I just upload files to GitHub'"
            ],
            correct: 1,
            explanation: "Show you understand workflows! Mention branching strategies, meaningful commits, pull requests, code reviews, and collaboration practices - not just basic commands."
        },
        {
            id: "t11",
            question: "When discussing code quality, mention:",
            options: [
                "Only that you write clean code",
                "Specific practices like code reviews, testing, documentation, and refactoring",
                "That you never make mistakes",
                "That quality doesn't matter if it works"
            ],
            correct: 1,
            explanation: "Get specific! Talk about code reviews, unit testing, meaningful names, documentation, design patterns, and continuous refactoring. Show you think beyond 'just working'."
        },
        {
            id: "t12",
            question: "During a system design interview, start by:",
            options: [
                "Immediately drawing boxes and arrows",
                "Asking clarifying questions about requirements and scale",
                "Listing every technology you know",
                "Designing the database schema"
            ],
            correct: 1,
            explanation: "Always clarify first! Ask about users, scale, features, constraints, and priorities. System design has no 'right' answer - it depends on requirements!"
        },
        {
            id: "t13",
            question: "What's the best response when asked about your GitHub/portfolio?",
            options: [
                "'I don't have one'",
                "Share it and walk through 1-2 interesting projects",
                "'Just look at it yourself'",
                "List every repo without explanation"
            ],
            correct: 1,
            explanation: "Treat it like a highlight reel! Share your GitHub/portfolio and walk through 1-2 projects you're proud of, explaining the problem, your approach, and interesting challenges."
        },
        {
            id: "t14",
            question: "When asked about testing, demonstrate knowledge by:",
            options: [
                "'I don't write tests'",
                "'Testing is QA's job'",
                "Discussing unit tests, integration tests, TDD, and why testing matters",
                "'I test by running the code once'"
            ],
            correct: 2,
            explanation: "Show you value quality! Discuss different types of testing, test-driven development, why tests are documentation, and how they enable confident refactoring."
        },
        {
            id: "t15",
            question: "If you're asked to explain a concept you just learned, you should:",
            options: [
                "Pretend you're an expert",
                "Say you don't know it well enough",
                "Explain what you understand and acknowledge you're still learning",
                "Avoid technical terms completely"
            ],
            correct: 2,
            explanation: "Be honest about your learning stage! Explain what you understand so far, show your learning approach, and express enthusiasm for going deeper. Growth mindset matters!"
        },
        {
            id: "t16",
            question: "When discussing performance optimization:",
            options: [
                "Always say 'premature optimization is evil' and stop",
                "Discuss measurement, identifying bottlenecks, and data-driven improvements",
                "Suggest optimizing everything",
                "Say performance doesn't matter"
            ],
            correct: 1,
            explanation: "Show data-driven thinking! Talk about profiling to find bottlenecks, measuring before and after, and making targeted optimizations where they matter most."
        },
        {
            id: "t17",
            question: "The best way to answer 'Tell me about a technical challenge' is:",
            options: [
                "Pick the hardest problem you've ever seen",
                "Describe a challenge where you learned something",
                "Focus only on the solution, not the problem",
                "Choose something with a straightforward solution"
            ],
            correct: 1,
            explanation: "Focus on learning! Pick a challenge that pushed you, explain your problem-solving approach, what you learned, and how it made you better. Growth is key!"
        },
        {
            id: "t18",
            question: "When asked about scalability, you should discuss:",
            options: [
                "Just buying bigger servers",
                "Horizontal vs vertical scaling, caching, load balancing, and database optimization",
                "That you've never built for scale",
                "Only theoretical concepts without examples"
            ],
            correct: 1,
            explanation: "Show architectural thinking! Discuss scaling strategies, caching layers, database optimization, load balancing, and making informed tradeoffs based on requirements."
        },
        {
            id: "t19",
            question: "If given a take-home assignment, you should:",
            options: [
                "Submit the bare minimum",
                "Show your best work: clean code, tests, documentation, and polish",
                "Use the most complex technologies possible",
                "Copy solutions from the internet"
            ],
            correct: 1,
            explanation: "This is your showcase! Write clean, well-tested code, add a good README, handle edge cases, and show attention to detail. Quality over complexity."
        },
        {
            id: "t20",
            question: "When discussing agile methodologies:",
            options: [
                "Just say you've heard of Scrum",
                "Discuss standups, sprints, retrospectives, and continuous improvement from experience",
                "Say agile is just a buzzword",
                "Only talk about theory without practical experience"
            ],
            correct: 1,
            explanation: "Share real experience! Discuss specific agile practices you've used (standups, sprints, retros), what worked well, challenges faced, and how you collaborate iteratively."
        }
    ],
    situational: [
        {
            id: "s1",
            question: "What's the RIGHT way to handle 'What are your salary expectations?'",
            options: [
                "Give a specific number immediately",
                "Say 'I'll take anything'",
                "Ask about the budget range and provide a researched range",
                "Refuse to discuss salary"
            ],
            correct: 2,
            explanation: "Turn it around politely! Ask about their budget first, then provide a researched range based on market rates, your experience, and the role's responsibilities."
        },
        {
            id: "s2",
            question: "If you're running late to an interview, you should:",
            options: [
                "Don't say anything and hope they don't notice",
                "Call/email immediately to inform them and give an ETA",
                "Skip the interview",
                "Show up late without explanation"
            ],
            correct: 1,
            explanation: "Communicate immediately! Call or email as soon as you know you'll be late, apologize, give an ETA, and ask if they'd prefer to reschedule. Respect their time."
        },
        {
            id: "s3",
            question: "When asked 'Where else are you interviewing?', you should:",
            options: [
                "Lie and say nowhere else",
                "List every company in detail",
                "Be honest at a high level without specifics: 'I'm exploring a few opportunities in [field]'",
                "Refuse to answer"
            ],
            correct: 2,
            explanation: "Be honest but strategic! Acknowledge you're exploring options in your field, but don't give specific competitors. It shows you're in demand without being unprofessional."
        },
        {
            id: "s4",
            question: "If you realize mid-interview this isn't the right role, you should:",
            options: [
                "End the interview immediately",
                "Complete the interview professionally and politely decline later",
                "Tell them it's a waste of time",
                "Stop trying and give bad answers"
            ],
            correct: 1,
            explanation: "Stay professional! Complete the interview respectfully - you might learn something, make connections, or discover other opportunities. Decline politely afterward."
        },
        {
            id: "s5",
            question: "How should you handle an unexpected technical question you can't answer?",
            options: [
                "Make up an answer",
                "Say 'I don't know' honestly, share your thought process, and express interest in learning",
                "Blame your previous education/jobs",
                "Get defensive"
            ],
            correct: 1,
            explanation: "Honesty + curiosity wins! Admit you don't know, show your problem-solving process, relate to what you DO know, and express genuine interest in learning more."
        },
        {
            id: "s6",
            question: "When asked 'Why do you want to work here?', avoid:",
            options: [
                "Generic answers like 'you're a great company'",
                "Specific details about the role and company",
                "Explaining how your goals align with theirs",
                "Showing enthusiasm"
            ],
            correct: 0,
            explanation: "Be specific! Research the company and mention specific projects, values, or opportunities that excite you. Generic flattery suggests you didn't prepare."
        },
        {
            id: "s7",
            question: "If the interviewer asks an illegal question (age, marital status, religion), you should:",
            options: [
                "Answer it to be polite",
                "Politely redirect: 'I'm not sure how that relates to the role. Can you tell me more about X?'",
                "Get angry immediately",
                "End the interview"
            ],
            correct: 1,
            explanation: "Redirect politely! Assume good intent first and steer back to job-related topics. If it persists or feels discriminatory, it's a red flag about the company."
        },
        {
            id: "s8",
            question: "What's the best approach when you don't have direct experience they're asking about?",
            options: [
                "Pretend you have it",
                "Say you have no related experience",
                "Bridge to similar experiences and emphasize transferable skills",
                "Apologize extensively"
            ],
            correct: 2,
            explanation: "Build a bridge! Discuss similar experiences, transferable skills, and how you've quickly learned analogous things before. Show capability, not just current experience."
        },
        {
            id: "s9",
            question: "When interviewing during lunch or coffee:",
            options: [
                "Order the most expensive item",
                "Order something easy to eat and focus on conversation",
                "Skip ordering to save money",
                "Order something messy to show you're relaxed"
            ],
            correct: 1,
            explanation: "Keep it simple! Order something easy to eat that won't distract from conversation. Follow their lead, use good table manners, and focus on building rapport."
        },
        {
            id: "s10",
            question: "How long should you wait before following up after an interview?",
            options: [
                "A few hours",
                "Wait for them to contact you",
                "Follow their stated timeline, then wait 1-2 business days before politely following up",
                "One month"
            ],
            correct: 2,
            explanation: "Respect their timeline! If they said 'we'll get back in a week', wait that week plus 1-2 business days, then send a polite follow-up expressing continued interest."
        },
        {
            id: "s11",
            question: "If asked about gaps in your resume:",
            options: [
                "Make up employment",
                "Be defensive about it",
                "Address it honestly and briefly, focusing on what you learned or did during that time",
                "Ignore the question"
            ],
            correct: 2,
            explanation: "Be honest and brief! Explain the gap positively - learning, travel, family, health - then pivot to what you learned and why you're ready and excited now."
        },
        {
            id: "s12",
            question: "The appropriate response when offered water/coffee is:",
            options: [
                "Always decline",
                "Accept if you'd like it - it's a courtesy",
                "Order something complicated",
                "Only accept if they have exactly what you want"
            ],
            correct: 1,
            explanation: "Accept if you want it! It's a genuine courtesy. Water is always safe. It can actually help - having something to do with your hands can reduce nervousness."
        }
    ],
    strengths: [
        {
            id: "str1",
            question: "When discussing your greatest strength, you should:",
            options: [
                "Pick something generic like 'hard worker'",
                "Choose a relevant strength and back it with a specific example",
                "List 10 different strengths",
                "Say you're perfect at everything"
            ],
            correct: 1,
            explanation: "Be specific and relevant! Pick one strength that matters for THIS role, and back it with a concrete example that demonstrates it in action."
        },
        {
            id: "str2",
            question: "Which is the BEST answer for 'What motivates you?'",
            options: [
                "'Money'",
                "'I'm motivated by solving problems and seeing the impact of my work on users'",
                "'Free snacks'",
                "'Just showing up'"
            ],
            correct: 1,
            explanation: "Show intrinsic motivation! Talk about challenge, growth, impact, learning, or helping others. Connect your motivation to the work you'd be doing."
        },
        {
            id: "str3",
            question: "When asked about your career goals:",
            options: [
                "'I want your job'",
                "Share realistic goals that align with the company's growth path",
                "'I have no goals'",
                "'Whatever pays the most'"
            ],
            correct: 1,
            explanation: "Show ambition AND fit! Share realistic goals that align with the role and company. Show you've thought about growth and how this position fits your path."
        },
        {
            id: "str4",
            question: "Which demonstrates the BEST self-awareness?",
            options: [
                "'I have no weaknesses'",
                "'I'm a perfectionist' (a strength disguised as weakness)",
                "'I struggle with public speaking, so I joined Toastmasters to improve'",
                "'My weakness is that I work too hard'"
            ],
            correct: 2,
            explanation: "Show real self-awareness! Acknowledge a genuine area for growth and demonstrate you're actively working on it. That's what interviewers want to see."
        },
        {
            id: "str5",
            question: "When asked 'Why should we hire you?', focus on:",
            options: [
                "Why you need the job",
                "Why you deserve it more than others",
                "How your skills and experience solve their needs",
                "How great you are"
            ],
            correct: 2,
            explanation: "Make it about THEM! Show how your specific skills and experience solve their problems and add value. Connect your strengths directly to their needs."
        },
        {
            id: "str6",
            question: "The best way to discuss work-life balance is:",
            options: [
                "'I want to work as little as possible'",
                "'I'll work 24/7 whatever you need'",
                "'I'm productive during work hours and value time to recharge so I can bring my best self'",
                "Don't mention it at all"
            ],
            correct: 2,
            explanation: "Frame it positively! Show you're productive and dedicated during work hours, and that recharging helps you perform better. It's about sustainability and effectiveness."
        },
        {
            id: "str7",
            question: "When asked about your ideal manager:",
            options: [
                "Describe the opposite of your last manager",
                "Focus on qualities like clear communication, feedback, and support for growth",
                "Say you don't need management",
                "Say any manager is fine"
            ],
            correct: 1,
            explanation: "Be positive and specific! Discuss qualities like clear communication, regular feedback, trust, and support for development. Never trash talk previous managers."
        },
        {
            id: "str8",
            question: "If asked 'What's your work style?', you should:",
            options: [
                "Say whatever you think they want to hear",
                "Describe your actual work style honestly and connect it to success",
                "Say you're flexible to any style",
                "Avoid answering"
            ],
            correct: 1,
            explanation: "Be authentic! Describe how you actually work best, give examples of when that style led to success, and show self-awareness. Culture fit matters for both sides!"
        },
        {
            id: "str9",
            question: "When discussing what you learned in school/previous role:",
            options: [
                "Say you learned nothing",
                "Only list courses or job duties",
                "Connect specific learnings to how they apply to this new role",
                "Complain about what wasn't taught"
            ],
            correct: 2,
            explanation: "Make it relevant! Discuss key learnings and explicitly connect them to this new opportunity. Show how past experiences prepared you for what's next."
        },
        {
            id: "str10",
            question: "The best approach when asked 'What's your biggest accomplishment?'",
            options: [
                "Pick something from childhood",
                "Choose a relevant achievement with measurable impact",
                "Say you haven't accomplished much yet",
                "List everything you've ever done"
            ],
            correct: 1,
            explanation: "Choose strategically! Pick a relevant accomplishment that showcases skills for this role, use STAR to tell the story, and quantify the impact with numbers."
        }
    ]
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questionsDatabase;
}
